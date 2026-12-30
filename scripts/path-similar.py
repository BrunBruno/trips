#!/usr/bin/env python3
import math
import re
from pathlib import Path
from typing import Dict, List, Tuple

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
TIMELINE_DIR = DATA_DIR / "timeline"

INPUT_FILE = TIMELINE_DIR / "points-bus.ts"
GROUPED_OUTPUT_FILE = TIMELINE_DIR / "points-bus-grouped.ts"
UNIQUE_OUTPUT_FILE = TIMELINE_DIR / "points-bus-unique.ts"
FILTERS_TS_PATH = BASE_DIR.parent / "src" / "global-maps" / "routes" / "filters" / "filters.ts"

# --- KONFIGURACJA PODOBIEŃSTWA ---
MATCH_DISTANCE_METERS = 350.0
QUANTILE_MATCH = 0.80
MIN_LENGTH_RATIO = 0.65
RESAMPLE_POINTS = 40
EARTH_RADIUS = 6371000.0


def latlng_to_xy(
    lat: float, lng: float, ref_lat: float, ref_lng: float
) -> Tuple[float, float]:
    x = math.radians(lng - ref_lng) * EARTH_RADIUS * math.cos(math.radians(ref_lat))
    y = math.radians(lat - ref_lat) * EARTH_RADIUS
    return (x, y)


def haversine_meters(p1: Tuple[float, float], p2: Tuple[float, float]) -> float:
    lat1, lon1 = p1
    lat2, lon2 = p2
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lambda = math.radians(lon2 - lon1)
    a = (
        math.sin(d_phi / 2) ** 2
        + math.cos(phi1) * math.cos(phi2) * math.sin(d_lambda / 2) ** 2
    )
    return 2 * EARTH_RADIUS * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def polyline_length(pts: List[Tuple[float, float]]) -> float:
    return sum(haversine_meters(pts[i], pts[i + 1]) for i in range(len(pts) - 1))


def resample_polyline(
    pts: List[Tuple[float, float]], num_samples: int
) -> List[Tuple[float, float]]:
    if len(pts) <= 1 or num_samples <= 1:
        return pts

    cum_dist = [0.0]
    for i in range(len(pts) - 1):
        cum_dist.append(cum_dist[-1] + haversine_meters(pts[i], pts[i + 1]))

    total_len = cum_dist[-1]
    if total_len == 0:
        return [pts[0]] * num_samples

    step = total_len / (num_samples - 1)
    sampled: List[Tuple[float, float]] = [pts[0]]
    seg_idx = 0

    for k in range(1, num_samples - 1):
        target = k * step
        while seg_idx < len(cum_dist) - 2 and cum_dist[seg_idx + 1] < target:
            seg_idx += 1
        seg_start = cum_dist[seg_idx]
        seg_len = cum_dist[seg_idx + 1] - seg_start
        t = (target - seg_start) / seg_len if seg_len > 0 else 0.0
        lat = pts[seg_idx][0] + t * (pts[seg_idx + 1][0] - pts[seg_idx][0])
        lng = pts[seg_idx][1] + t * (pts[seg_idx + 1][1] - pts[seg_idx][1])
        sampled.append((lat, lng))

    sampled.append(pts[-1])
    return sampled


def point_to_segment_dist_sq(
    px: float, py: float, ax: float, ay: float, bx: float, by: float
) -> float:
    abx, aby = bx - ax, by - ay
    apx, apy = px - ax, py - ay
    ab_len_sq = abx * abx + aby * aby
    if ab_len_sq == 0.0:
        return apx * apx + apy * apy
    t = max(0.0, min(1.0, (apx * abx + apy * aby) / ab_len_sq))
    cx = ax + t * abx
    cy = ay + t * aby
    dx, dy = px - cx, py - cy
    return dx * dx + dy * dy


def quantile(values: List[float], q: float) -> float:
    if not values:
        return float("inf")
    s = sorted(values)
    idx = min(len(s) - 1, max(0, int(math.ceil(q * len(s)) - 1)))
    return s[idx]


def routes_are_similar(r1: Dict, r2: Dict) -> bool:
    len1, len2 = r1["length"], r2["length"]
    if len1 == 0 or len2 == 0:
        return False

    if min(len1, len2) / max(len1, len2) < MIN_LENGTH_RATIO:
        return False

    pad = MATCH_DISTANCE_METERS * 1.5
    lat_pad = pad / 111320.0
    lng_pad = pad / (111320.0 * max(0.1, math.cos(math.radians(r1["ref_lat"]))))
    if (
        r1["max_lat"] + lat_pad < r2["min_lat"]
        or r2["max_lat"] + lat_pad < r1["min_lat"]
        or r1["max_lng"] + lng_pad < r2["min_lng"]
        or r2["max_lng"] + lng_pad < r1["min_lng"]
    ):
        return False

    ref_lat = (r1["ref_lat"] + r2["ref_lat"]) * 0.5
    ref_lng = (r1["ref_lng"] + r2["ref_lng"]) * 0.5

    pts1 = [latlng_to_xy(p[0], p[1], ref_lat, ref_lng) for p in r1["sampled"]]
    pts2 = [latlng_to_xy(p[0], p[1], ref_lat, ref_lng) for p in r2["sampled"]]

    d1_to_2 = [
        math.sqrt(
            min(
                point_to_segment_dist_sq(
                    px, py, pts2[i][0], pts2[i][1], pts2[i + 1][0], pts2[i + 1][1]
                )
                for i in range(len(pts2) - 1)
            )
        )
        for px, py in pts1
    ]
    if quantile(d1_to_2, QUANTILE_MATCH) > MATCH_DISTANCE_METERS:
        return False

    d2_to_1 = [
        math.sqrt(
            min(
                point_to_segment_dist_sq(
                    px, py, pts1[i][0], pts1[i][1], pts1[i + 1][0], pts1[i + 1][1]
                )
                for i in range(len(pts1) - 1)
            )
        )
        for px, py in pts2
    ]
    return quantile(d2_to_1, QUANTILE_MATCH) <= MATCH_DISTANCE_METERS


def parse_routes_from_ts(file_path: Path) -> Tuple[str, List[Dict]]:
    content = file_path.read_text(encoding="utf-8")

    export_match = re.search(r"export\s+const\s+\w+[^=]*=\s*\[", content)
    header = content[: export_match.start()].strip() if export_match else ""

    route_pattern = re.compile(
        r"(?P<comment>(?:[ \t]*//[^\n]*\n)*)"
        r"[ \t]*(?P<obj>\{\s*"
        r'id:\s*"(?P<id>[^"]+)",\s*'
        r'(?:typ:\s*"(?P<typ>[^"]+)",\s*)?'
        r"path:\s*\[(?P<path>.*?)\],?\s*"
        r"\})",
        re.DOTALL,
    )
    point_pattern = re.compile(
        r"lat:\s*(?P<lat>-?\d+(?:\.\d+)?)\s*,\s*lng:\s*(?P<lng>-?\d+(?:\.\d+)?)"
    )

    routes: List[Dict] = []
    for m in route_pattern.finditer(content):
        pts = [
            (float(pm.group("lat")), float(pm.group("lng")))
            for pm in point_pattern.finditer(m.group("path"))
        ]
        if len(pts) < 2:
            continue

        lats = [p[0] for p in pts]
        lngs = [p[1] for p in pts]
        comment = m.group("comment").rstrip()
        obj_text = m.group("obj").strip()

        raw_block = f"{comment}\n{obj_text}" if comment else obj_text
        raw_lines = [line for line in raw_block.splitlines()]

        routes.append(
            {
                "id": m.group("id"),
                "pts": pts,
                "sampled": resample_polyline(pts, RESAMPLE_POINTS),
                "length": polyline_length(pts),
                "min_lat": min(lats),
                "max_lat": max(lats),
                "min_lng": min(lngs),
                "max_lng": max(lngs),
                "ref_lat": sum(lats) / len(lats),
                "ref_lng": sum(lngs) / len(lngs),
                "raw_lines": raw_lines,
            }
        )

    return header, routes


def format_route_block(raw_lines: List[str], indent: str) -> str:
    indented = "\n".join(
        f"{indent}{line.lstrip()}" if line.strip() else "" for line in raw_lines
    )
    return f"{indented},"


def update_filters_ts(
    group_export_names: List[str], include_unique: bool
) -> None:
    """Dopisuje zakomentowane importy i wpisy zgrupowanych list do filters.ts."""
    grouped_import_path = "../../../../scripts/data/timeline/points-bus-grouped"
    unique_import_path = "../../../../scripts/data/timeline/points-bus-unique"

    if not FILTERS_TS_PATH.exists():
        FILTERS_TS_PATH.parent.mkdir(parents=True, exist_ok=True)
        lines = ['import type { RoutePoint } from "../../../src/map/map-types";']
        if group_export_names:
            joined = ", ".join(group_export_names)
            lines.append(f'import {{ {joined} }} from "{grouped_import_path}";')
        if include_unique:
            lines.append(
                f'import {{ busPointsUnique }} from "{unique_import_path}";'
            )
        lines.extend(["", "export const filteredPoints: RoutePoint[] = ["])
        for name in group_export_names:
            lines.append(f"  // ...{name},")
        if include_unique:
            lines.append("  // ...busPointsUnique,")
        lines.extend(["];", ""])
        FILTERS_TS_PATH.write_text("\n".join(lines), encoding="utf-8")
        print(f"Created {FILTERS_TS_PATH}")
        return

    content = FILTERS_TS_PATH.read_text(encoding="utf-8")
    updated = content

    # 1. Brakujące importy
    missing_imports: List[str] = []
    if group_export_names and grouped_import_path not in updated:
        joined = ", ".join(group_export_names)
        missing_imports.append(f'import {{ {joined} }} from "{grouped_import_path}";')
    if include_unique and unique_import_path not in updated:
        missing_imports.append(
            f'import {{ busPointsUnique }} from "{unique_import_path}";'
        )

    if missing_imports:
        export_marker = re.search(r"\nexport\s+const\s+filteredPoints\b", updated)
        if export_marker:
            insert_pos = export_marker.start()
            imports_block = "\n".join(missing_imports) + "\n"
            updated = updated[:insert_pos] + imports_block + updated[insert_pos:]

    # 2. Brakujące zakomentowane wpisy ...nazwa,
    all_names = list(group_export_names)
    if include_unique:
        all_names.append("busPointsUnique")

    missing_spreads: List[str] = []
    for name in all_names:
        if not re.search(rf"\.\.\.{re.escape(name)}\b", updated):
            missing_spreads.append(f"  // ...{name},")

    if missing_spreads:
        array_match = re.search(
            r"(export\s+const\s+filteredPoints\s*:\s*RoutePoint\[\]\s*=\s*\[.*?)(^\];)",
            updated,
            re.DOTALL | re.MULTILINE,
        )
        if array_match:
            before_close = array_match.group(1)
            closing = array_match.group(2)
            spreads_block = "\n".join(missing_spreads) + "\n"
            updated = (
                updated[: array_match.start()]
                + before_close
                + spreads_block
                + closing
                + updated[array_match.end() :]
            )

    if updated != content:
        FILTERS_TS_PATH.write_text(updated, encoding="utf-8")
        print(
            f"Updated {FILTERS_TS_PATH.name}: "
            f"+{len(missing_imports)} imports, +{len(missing_spreads)} entries"
        )
    else:
        print(f"Unchanged {FILTERS_TS_PATH.name}: all entries already included")


def main() -> None:
    if not INPUT_FILE.exists():
        print(f"Błąd: nie znaleziono pliku {INPUT_FILE}")
        return

    header, routes = parse_routes_from_ts(INPUT_FILE)
    print(f"Wczytano {len(routes)} tras z {INPUT_FILE}")

    n = len(routes)
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a: int, b: int) -> None:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra

    for i in range(n):
        for j in range(i + 1, n):
            if find(i) == find(j):
                continue
            if routes_are_similar(routes[i], routes[j]):
                union(i, j)

    groups_map: Dict[int, List[Dict]] = {}
    for i, r in enumerate(routes):
        root = find(i)
        groups_map.setdefault(root, []).append(r)

    multi_groups = [g for g in groups_map.values() if len(g) >= 2]
    multi_groups.sort(key=len, reverse=True)
    unique_routes = [g[0] for g in groups_map.values() if len(g) == 1]

    # Zapis points-bus-grouped.ts jako osobne eksporty: busGroup1Points, busGroup2Points...
    grouped_parts: List[str] = []
    if header:
        grouped_parts.append(header + "\n")

    group_export_names: List[str] = []
    for idx, grp in enumerate(multi_groups, start=1):
        export_name = f"busGroup{idx}Points"
        group_export_names.append(export_name)
        grouped_parts.append(f"// Grupa {idx} ({len(grp)} tras)")
        grouped_parts.append(f"export const {export_name}: RoutePoint[] = [")
        for r in grp:
            grouped_parts.append(format_route_block(r["raw_lines"], "  "))
        grouped_parts.append("];\n")

    GROUPED_OUTPUT_FILE.write_text("\n".join(grouped_parts), encoding="utf-8")

    # Zapis points-bus-unique.ts
    unique_parts: List[str] = []
    if header:
        unique_parts.append(header + "\n")
    unique_parts.append("export const busPointsUnique: RoutePoint[] = [")
    for r in unique_routes:
        unique_parts.append(format_route_block(r["raw_lines"], "  "))
    unique_parts.append("];\n")
    UNIQUE_OUTPUT_FILE.write_text("\n".join(unique_parts), encoding="utf-8")

    # Aktualizacja filters.ts
    update_filters_ts(
        group_export_names=group_export_names,
        include_unique=bool(unique_routes),
    )

    print(
        f"Znaleziono {len(multi_groups)} grup "
        f"(łącznie {sum(len(g) for g in multi_groups)} tras)."
    )
    print(f"Unikalnych tras: {len(unique_routes)}.")
    print(f"Zapisano:\n  - {GROUPED_OUTPUT_FILE}\n  - {UNIQUE_OUTPUT_FILE}")


if __name__ == "__main__":
    main()