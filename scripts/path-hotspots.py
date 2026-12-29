#!/usr/bin/env python3
import math
import re
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List, Tuple

# Ścieżki spójne z Twoimi pozostałymi skryptami
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"

INPUT_FILES = [
    # DATA_DIR / "timeline" / "points-car-short.ts",
    # DATA_DIR / "timeline" / "points-car-long.ts",
    BASE_DIR.parent / "src" / "global-maps" / "routes" / "data-bm" / "points-bus.ts"
]

# Konfiguracja analizy
CLUSTER_RADIUS_METERS = 300  # Promień łączenia bliskich punktów w jedno miejsce
MIN_VISITS = 3               # Pokaż tylko miejsca z co najmniej tyloma startami/końcami
TOP_PLACES = 25              # Ile najczęstszych miejsc wypisać
TOP_PAIRS = 20               # Ile najczęstszych par A <-> B wypisać


def haversine_meters(
    coord1: Tuple[float, float], coord2: Tuple[float, float]
) -> float:
    """Oblicza odległość w metrach między dwoma punktami (lat, lng)."""
    lat1, lon1 = coord1
    lat2, lon2 = coord2
    r = 6371000.0

    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lambda = math.radians(lon2 - lon1)

    a = (
        math.sin(d_phi / 2) ** 2
        + math.cos(phi1) * math.cos(phi2) * math.sin(d_lambda / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return r * c


def parse_route_endpoints(file_path: Path) -> List[Tuple[Tuple[float, float], Tuple[float, float]]]:
    """Zwraca listę par (start, end) dla każdej trasy z pliku .ts."""
    if not file_path.exists():
        print(f"Uwaga: nie znaleziono pliku, pomijam: {file_path}")
        return []

    content = file_path.read_text(encoding="utf-8")

    route_pattern = re.compile(
        r"\{\s*"
        r'id:\s*"(?P<id>[^"]+)",\s*'
        r'(?:typ:\s*"(?P<typ>[^"]+)",\s*)?'
        r"path:\s*\[(?P<path>.*?)\],?\s*"
        r"\}",
        re.DOTALL,
    )

    point_pattern = re.compile(
        r"lat:\s*(?P<lat>-?\d+(?:\.\d+)?)\s*,\s*lng:\s*(?P<lng>-?\d+(?:\.\d+)?)"
    )

    endpoints: List[Tuple[Tuple[float, float], Tuple[float, float]]] = []
    for match in route_pattern.finditer(content):
        pts = [
            (float(pm.group("lat")), float(pm.group("lng")))
            for pm in point_pattern.finditer(match.group("path"))
        ]
        if len(pts) >= 2:
            endpoints.append((pts[0], pts[-1]))

    return endpoints


def assign_to_cluster(
    point: Tuple[float, float],
    clusters: List[Dict[str, Any]],
    radius: float,
) -> int:
    """
    Przypisuje punkt do najbliższego klastra w promieniu `radius`
    lub tworzy nowy klaster. Zwraca indeks klastra.
    """
    best_idx = -1
    best_dist = float("inf")

    for idx, cl in enumerate(clusters):
        dist = haversine_meters(point, cl["center"])
        if dist <= radius and dist < best_dist:
            best_dist = dist
            best_idx = idx

    if best_idx != -1:
        cl = clusters[best_idx]
        n = cl["count"]
        # Aktualizuj średni środek klastra (centroid)
        cl["center"] = (
            (cl["center"][0] * n + point[0]) / (n + 1),
            (cl["center"][1] * n + point[1]) / (n + 1),
        )
        cl["count"] = n + 1
        return best_idx

    clusters.append({"center": point, "count": 1})
    return len(clusters) - 1


def main() -> None:
    all_endpoints: List[Tuple[Tuple[float, float], Tuple[float, float]]] = []

    for file_path in INPUT_FILES:
        loaded = parse_route_endpoints(file_path)
        print(f"Wczytano {len(loaded):4d} tras z {file_path.name}")
        all_endpoints.extend(loaded)

    if not all_endpoints:
        print("Brak tras do analizy.")
        return

    clusters: List[Dict[str, Any]] = []
    pair_counter: Counter[Tuple[int, int]] = Counter()

    for start, end in all_endpoints:
        idx_a = assign_to_cluster(start, clusters, CLUSTER_RADIUS_METERS)
        idx_b = assign_to_cluster(end, clusters, CLUSTER_RADIUS_METERS)

        # Ignoruj pętle w obrębie tego samego klastra przy zliczaniu par
        if idx_a != idx_b:
            pair_key = (min(idx_a, idx_b), max(idx_a, idx_b))
            pair_counter[pair_key] += 1

    # Posortuj klastry po liczbie wystąpień (start + koniec)
    ranked_clusters = sorted(
        [(idx, cl) for idx, cl in enumerate(clusters) if cl["count"] >= MIN_VISITS],
        key=lambda item: item[1]["count"],
        reverse=True,
    )

    print(f"\n=== TOP MIEJSCA (promień: {CLUSTER_RADIUS_METERS} m, min. {MIN_VISITS} wizyt) ===")
    print(f"Łącznie znaleziono {len(clusters)} unikalnych miejsc.\n")

    for rank, (orig_idx, cl) in enumerate(ranked_clusters[:TOP_PLACES], start=1):
        lat = round(cl["center"][0], 6)
        lng = round(cl["center"][1], 6)
        gmaps = f"https://www.google.com/maps?q={lat},{lng}"
        print(
            f"{rank:2d}. [#{orig_idx:<3d}] {cl['count']:4d} tras  |  ({lat}, {lng})  |  {gmaps}"
        )

    print(f"\n=== TOP PARY A <-> B ===")
    for rank, ((idx_a, idx_b), count) in enumerate(
        pair_counter.most_common(TOP_PAIRS), start=1
    ):
        a_lat, a_lng = round(clusters[idx_a]["center"][0], 6), round(clusters[idx_a]["center"][1], 6)
        b_lat, b_lng = round(clusters[idx_b]["center"][0], 6), round(clusters[idx_b]["center"][1], 6)
        print(
            f"{rank:2d}. {count:4d} tras  |  #{idx_a} ({a_lat}, {a_lng})  <->  #{idx_b} ({b_lat}, {b_lng})"
        )

    print("\n=== GOTOWY SZABLON DO TARGET_PAIRS (TOP 5 PAR) ===")
    print("TARGET_PAIRS = [")
    for rank, ((idx_a, idx_b), count) in enumerate(pair_counter.most_common(5), start=1):
        a_lat, a_lng = round(clusters[idx_a]["center"][0], 6), round(clusters[idx_a]["center"][1], 6)
        b_lat, b_lng = round(clusters[idx_b]["center"][0], 6), round(clusters[idx_b]["center"][1], 6)
        print(f'    {{"name": "pair-{rank}", "a": ({a_lat}, {a_lng}), "b": ({b_lat}, {b_lng})}},  # {count} tras')
    print("]")


if __name__ == "__main__":
    main()