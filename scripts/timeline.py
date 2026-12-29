#!/usr/bin/env python3
import json
from collections import defaultdict
from datetime import datetime, timezone, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

# Ścieżki względne względem lokalizacji skryptu (folder scripts/)
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data" / "timeline"
INPUT_FILE = DATA_DIR / "Timeline.json"

# Konfiguracja filtrowania
IGNORE_FLIGHTS = False           # True = pomija loty samolotem (FLYING)
MIN_DISTANCE_METERS = 150        # Minimalny dystans podróży w metrach (odsiewa drgania GPS w hotelu)
CAR_LONG_DISTANCE_METERS = 20000 # Próg podziału tras samochodowych (20 km)

# Mapowanie: klucz grupy -> (nazwa pliku, nazwa eksportowanej zmiennej)
# Aktywne są tylko trasy samochodowe (podzielone na krótkie i długie).
# Pozostałe typy są zakomentowane, żeby nie nadpisywać/tworzyć innych plików.
OUTPUT_CONFIG: Dict[str, Tuple[str, str]] = {
    # "car_short": ("points-car-short.ts", "carShortPoints"),
    # "car_long": ("points-car-long.ts", "carLongPoints"),
    # "l": ("points-train.ts", "trainPoints"),
    "n": ("points-bus.ts", "busPoints"),
    # "d": ("points-ferry.ts", "ferryPoints"),
    # "c": ("points-flight.ts", "flightPoints"),
    # "w": ("points-walk.ts", "walkPoints"),
}


def parse_lat_lng(raw: str) -> Dict[str, float]:
    """Konwertuje '-20.4335649°, 57.6783441°' na {'lat': -20.433565, 'lng': 57.678344}."""
    cleaned = raw.replace("°", "").strip()
    lat_str, lng_str = [part.strip() for part in cleaned.split(",")]
    return {
        "lat": round(float(lat_str), 6),
        "lng": round(float(lng_str), 6),
    }


def parse_iso_timestamp(iso_str: str) -> datetime:
    """Parsuje datę ISO z pliku Google Timeline do obiektu datetime (z obsługą 'Z')."""
    if iso_str.endswith("Z"):
        iso_str = iso_str[:-1] + "+00:00"
    return datetime.fromisoformat(iso_str)


def format_local_datetime(iso_str: str, offset_minutes: Optional[int]) -> Tuple[str, str]:
    """Zwraca (YYYY-MM-DD, HH:MM) w lokalnej strefie czasowej podróży."""
    dt = parse_iso_timestamp(iso_str)
    if offset_minutes is not None:
        local_tz = timezone(timedelta(minutes=offset_minutes))
        dt = dt.astimezone(local_tz)
    return dt.strftime("%Y-%m-%d"), dt.strftime("%H:%M")


def map_activity_to_typ(activity_type: str) -> Optional[str]:
    """Mapuje typ ruchu z Google Timeline na pole `typ` używane na mapie."""
    mapping: Dict[str, Optional[str]] = {
        "WALKING": "w",
        "RUNNING": "w",
        "IN_TRAIN": "l",
        "IN_SUBWAY": "l",
        "IN_BUS": "n",
        "IN_TRAM": "n",
        "IN_FERRY": "d",
        "FLYING": "c",
        "IN_PASSENGER_VEHICLE": None,
    }
    return mapping.get(activity_type, None)


def convert_timeline(data: Dict[str, Any]) -> Dict[str, List[Dict[str, Any]]]:
    segments = data.get("semanticSegments", [])

    # 1. Wyciągnij wszystkie punkty pośrednie z bloków `timelinePath` i posortuj po czasie
    all_path_points: List[Tuple[float, Dict[str, float]]] = []
    for seg in segments:
        for pt in seg.get("timelinePath", []):
            if "point" in pt and "time" in pt:
                ts = parse_iso_timestamp(pt["time"]).timestamp()
                coords = parse_lat_lng(pt["point"])
                all_path_points.append((ts, coords))

    all_path_points.sort(key=lambda item: item[0])

    # 2. Przetwórz każdy segment podróży (`activity`) i pogrupuj
    grouped: Dict[str, List[Dict[str, Any]]] = defaultdict(list)
    counter = 1

    for seg in segments:
        activity = seg.get("activity")
        if not activity:
            continue

        activity_type = activity.get("topCandidate", {}).get("type", "UNKNOWN")
        distance = float(activity.get("distanceMeters", 0))

        if IGNORE_FLIGHTS and activity_type == "FLYING":
            continue
        if distance < MIN_DISTANCE_METERS:
            continue

        typ = map_activity_to_typ(activity_type)

        # Wyznacz klucz grupy: dla aut dzielimy po dystansie 20 km
        if typ is None:
            group_key = "car_long" if distance >= CAR_LONG_DISTANCE_METERS else "car_short"
        else:
            group_key = typ

        # Pomiń od razu typy, które są zakomentowane w OUTPUT_CONFIG
        if group_key not in OUTPUT_CONFIG:
            continue

        start_str = seg["startTime"]
        end_str = seg["endTime"]
        start_ts = parse_iso_timestamp(start_str).timestamp()
        end_ts = parse_iso_timestamp(end_str).timestamp()

        start_coords = parse_lat_lng(activity["start"]["latLng"])
        end_coords = parse_lat_lng(activity["end"]["latLng"])

        # Dopasuj punkty GPS z `timelinePath` wpadające w przedział czasowy podróży
        intermediate_coords = [
            coords
            for ts, coords in all_path_points
            if (start_ts - 60) <= ts <= (end_ts + 60)
        ]

        raw_path = [start_coords] + intermediate_coords + [end_coords]

        # Usuń duplikaty występujące bezpośrednio po sobie
        dedup_path: List[Dict[str, float]] = []
        for pt in raw_path:
            if (
                not dedup_path
                or dedup_path[-1]["lat"] != pt["lat"]
                or dedup_path[-1]["lng"] != pt["lng"]
            ):
                dedup_path.append(pt)

        start_offset = seg.get("startTimeTimezoneUtcOffsetMinutes")
        end_offset = seg.get("endTimeTimezoneUtcOffsetMinutes", start_offset)
        start_date, start_time = format_local_datetime(start_str, start_offset)
        end_date, end_time = format_local_datetime(end_str, end_offset)
        date_label = start_date if start_date == end_date else f"{start_date} -> {end_date}"

        route_obj: Dict[str, Any] = {
            "id": f"trip-{start_date}-{counter:03d}-{activity_type.lower()}",
            "path": dedup_path,
            "_comment": f"Data: {date_label} ({start_time} - {end_time}) | {activity_type} | {round(distance)} m",
        }
        if typ is not None:
            route_obj["typ"] = typ

        grouped[group_key].append(route_obj)
        counter += 1

    return grouped


def write_ts_file(output_path: Path, export_name: str, routes: List[Dict[str, Any]]) -> None:
    lines: List[str] = [
        'import type { RoutePoint } from "../../../map/map-types";',
        "",
        f"export const {export_name}: RoutePoint[] = [",
    ]

    for route in routes:
        lines.append(f"  // {route['_comment']}")
        lines.append("  {")
        lines.append(f"    id: {json.dumps(route['id'])},")
        if "typ" in route:
            lines.append(f"    typ: {json.dumps(route['typ'])},")
        lines.append("    path: [")
        for pt in route["path"]:
            lines.append(f"      {{ lat: {pt['lat']}, lng: {pt['lng']} }},")
        lines.append("    ],")
        lines.append("  },")

    lines.append("];")
    lines.append("")

    output_path.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    if not INPUT_FILE.exists():
        raise FileNotFoundError(f"Nie znaleziono pliku wejściowego: {INPUT_FILE}")

    with INPUT_FILE.open("r", encoding="utf-8") as f:
        timeline_data = json.load(f)

    grouped = convert_timeline(timeline_data)
    total = 0

    for group_key, (filename, export_name) in OUTPUT_CONFIG.items():
        routes = grouped.get(group_key, [])
        if not routes:
            continue
        output_path = DATA_DIR / filename
        write_ts_file(output_path, export_name, routes)
        total += len(routes)
        print(f"Zapisano {len(routes):4d} tras -> {output_path.name}")

    print(f"Gotowe! Łącznie zapisano {total} tras.")


if __name__ == "__main__":
    main()