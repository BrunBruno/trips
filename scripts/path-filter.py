#!/usr/bin/env python3
import json
import math
import re
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple
from collections import Counter
import sys

# Relative paths matching your existing script structure
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
OUTPUT_DIR = DATA_DIR / "filtered"
FILTERS_TS_PATH = BASE_DIR.parent / "src" / "global-maps" / "routes" / "filters" / "filters.ts"

INPUT_FILES = [
    # DATA_DIR / "timeline" / "points-car-short.ts",
    # DATA_DIR / "timeline" / "points-car-long.ts",
    BASE_DIR.parent / "src" / "global-maps" / "routes" / "data-bm" / "points-bus.ts"
]

# Default search radius around A and B in meters (can be overridden per pair)
# DEFAULT_RADIUS_METERS = 500
DEFAULT_RADIUS_METERS = 300

# Define your filters:
# 1. Pair mode (both "a" and "b"): finds routes A <-> B
# 2. Single point mode (only "a", omit "b" or set to None): finds all routes from/to A

TARGET_PAIRS = []

# If True, checks if ANY point along the path passes near A (and B if provided).
CHECK_INTERMEDIATE_POINTS = False


def haversine_meters(
    coord1: Tuple[float, float], coord2: Tuple[float, float]
) -> float:
    """Calculates great-circle distance in meters between two (lat, lng) points."""
    lat1, lon1 = coord1
    lat2, lon2 = coord2
    r = 6371000.0  # Earth radius in meters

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


def to_export_name(name: str) -> str:
    """Converts a filename like 'home-work' or 'home_work' to 'homeWorkPoints'."""
    parts = [p for p in re.split(r"[^a-zA-Z0-9]+", name) if p]
    if not parts:
        return "filteredPoints"
    camel = parts[0].lower() + "".join(p.capitalize() for p in parts[1:])
    if camel[0].isdigit():
        camel = f"route{camel}"
    return f"{camel}Points"


def parse_ts_routes(file_path: Path) -> Tuple[str, List[Dict[str, Any]]]:
    """Extracts the export variable name and RoutePoint objects from a .ts file."""
    if not file_path.exists():
        print(f"Warning: file not found, skipping: {file_path}")
        return "", []

    content = file_path.read_text(encoding="utf-8")

    # Preserve original export name (fallback to filename-based name if not found)
    export_match = re.search(r"export\s+const\s+(\w+)\s*:", content)
    export_name = (
        export_match.group(1) if export_match else to_export_name(file_path.stem)
    )

    # Captures optional comment line immediately above the object
    route_pattern = re.compile(
        r"(?://\s*(?P<comment>[^\n]+)\n\s*)?"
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

    routes: List[Dict[str, Any]] = []
    for match in route_pattern.finditer(content):
        path_points = [
            {"lat": float(pm.group("lat")), "lng": float(pm.group("lng"))}
            for pm in point_pattern.finditer(match.group("path"))
        ]
        if not path_points:
            continue

        route: Dict[str, Any] = {
            "id": match.group("id"),
            "path": path_points,
        }
        if match.group("typ"):
            route["typ"] = match.group("typ")
        if match.group("comment"):
            route["_comment"] = match.group("comment")

        routes.append(route)

    return export_name, routes


def matches_target(
    path: List[Dict[str, float]],
    point_a: Tuple[float, float],
    point_b: Optional[Tuple[float, float]],
    radius: float,
) -> bool:
    """
    If point_b is provided: matches routes connecting A and B (either direction).
    If point_b is None: matches routes starting or ending near A.
    """
    if len(path) < 2:
        return False

    # Mode 2: Only point A provided (routes from A or to A)
    if point_b is None:
        if not CHECK_INTERMEDIATE_POINTS:
            start = (path[0]["lat"], path[0]["lng"])
            end = (path[-1]["lat"], path[-1]["lng"])
            return (
                haversine_meters(start, point_a) <= radius
                or haversine_meters(end, point_a) <= radius
            )

        return any(
            haversine_meters((pt["lat"], pt["lng"]), point_a) <= radius
            for pt in path
        )

    # Mode 1: Both points A and B provided (A <-> B)
    if not CHECK_INTERMEDIATE_POINTS:
        start = (path[0]["lat"], path[0]["lng"])
        end = (path[-1]["lat"], path[-1]["lng"])

        a_to_b = (
            haversine_meters(start, point_a) <= radius
            and haversine_meters(end, point_b) <= radius
        )
        b_to_a = (
            haversine_meters(start, point_b) <= radius
            and haversine_meters(end, point_a) <= radius
        )
        return a_to_b or b_to_a

    # Intermediate check: any point near A and any point near B
    found_a = False
    found_b = False
    for pt in path:
        coord = (pt["lat"], pt["lng"])
        if not found_a and haversine_meters(coord, point_a) <= radius:
            found_a = True
        if not found_b and haversine_meters(coord, point_b) <= radius:
            found_b = True
        if found_a and found_b:
            return True

    return False


def write_ts_file(
    output_path: Path,
    export_name: str,
    routes: List[Dict[str, Any]],
    import_path: str,
    include_comments: bool = False,
) -> None:
    lines: List[str] = [
        f'import type {{ RoutePoint }} from "{import_path}";',
        "",
        f"export const {export_name}: RoutePoint[] = [",
    ]

    for route in routes:
        if include_comments and "_comment" in route:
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

def natural_sort_key(path: Path) -> List[Any]:
    """Sortuje pliki naturalnie, np. pair-2 przed pair-10."""
    return [
        int(part) if part.isdigit() else part.lower()
        for part in re.split(r"(\d+)", path.stem)
    ]


def update_filters_ts() -> None:
    """Dopisuje brakujące pliki z data/filtered/*.ts do filters.ts (zachowuje komentarze)."""
    filtered_files = sorted(OUTPUT_DIR.glob("*.ts"), key=natural_sort_key)
    entries = [
        (file_path.stem, to_export_name(file_path.stem))
        for file_path in filtered_files
    ]

    # Jeśli filters.ts jeszcze nie istnieje, utwórz go od zera
    if not FILTERS_TS_PATH.exists():
        FILTERS_TS_PATH.parent.mkdir(parents=True, exist_ok=True)
        lines = [
            'import type { RoutePoint } from "../../../src/map/map-types";',
            'import { carLongPoints } from "../../../../scripts/data/timeline/points-car-long";',
            'import { carShortPoints } from "../../../../scripts/data/timeline/points-car-short";',
            "",
        ]
        for stem, export_name in entries:
            lines.append(
                f'import {{ {export_name} }} from "../../../../scripts/data/filtered/{stem}";'
            )
        lines.extend([
            "",
            "export const filteredPoints: RoutePoint[] = [",
            "  //",
            "  // ...carLongPoints,",
            "  // ...carShortPoints,",
            "  //",
        ])
        for _, export_name in entries:
            lines.append(f"  // ...{export_name},")
        lines.extend(["];", ""])
        FILTERS_TS_PATH.write_text("\n".join(lines), encoding="utf-8")
        print(f"Created {FILTERS_TS_PATH} with {len(entries)} filtered entries")
        return

    content = FILTERS_TS_PATH.read_text(encoding="utf-8")
    updated = content

    # 1. Brakujące importy
    missing_imports: List[str] = []
    for stem, export_name in entries:
        import_path = f"../../../../scripts/data/filtered/{stem}"
        if import_path not in updated:
            missing_imports.append(
                f'import {{ {export_name} }} from "{import_path}";'
            )

    if missing_imports:
        export_marker = re.search(r"\nexport\s+const\s+filteredPoints\b", updated)
        if export_marker:
            insert_pos = export_marker.start()
            imports_block = "\n".join(missing_imports) + "\n"
            updated = updated[:insert_pos] + imports_block + updated[insert_pos:]

    # 2. Brakujące wpisy w tablicy filteredPoints (dodawane jako zakomentowane)
    missing_spreads: List[str] = []
    for _, export_name in entries:
        if not re.search(rf"\.\.\.{re.escape(export_name)}\b", updated):
            missing_spreads.append(f"  // ...{export_name},")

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
        print(f"Unchanged {FILTERS_TS_PATH.name}: all filtered files already included")


def main() -> None:
    validate_target_pairs(TARGET_PAIRS)

    sources: List[Tuple[Path, str, List[Dict[str, Any]]]] = []
    all_routes: List[Dict[str, Any]] = []

    for file_path in INPUT_FILES:
        export_name, loaded = parse_ts_routes(file_path)
        if not export_name:
            continue
        print(f"Loaded {len(loaded):4d} routes from {file_path.name}")
        sources.append((file_path, export_name, loaded))
        all_routes.extend(loaded)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    matched_ids: Set[str] = set()

    # 1. Merge new matched routes with existing filtered/<name>.ts (never wipe existing data)
    for pair in TARGET_PAIRS:
        pair_name = pair["name"]
        point_a = pair["a"]
        point_b = pair.get("b")
        radius = pair.get("radius", DEFAULT_RADIUS_METERS)

        matched = [
            route
            for route in all_routes
            if route["id"] not in matched_ids
            and matches_target(route["path"], point_a, point_b, radius)
        ]

        for route in matched:
            matched_ids.add(route["id"])

        output_path = OUTPUT_DIR / f"{pair_name}.ts"
        export_name = to_export_name(pair_name)
        mode_label = "A <-> B" if point_b is not None else "from/to A"

        existing_routes: List[Dict[str, Any]] = []
        if output_path.exists():
            _, existing_routes = parse_ts_routes(output_path)

        existing_ids = {r["id"] for r in existing_routes}
        new_routes = [r for r in matched if r["id"] not in existing_ids]

        # Skip rewriting if file already exists and there are no new routes to append
        if output_path.exists() and not new_routes:
            print(
                f"Skipped filtered/{output_path.name} ({mode_label}): 0 new routes (kept {len(existing_routes)})"
            )
            continue

        merged_routes = existing_routes + new_routes
        write_ts_file(
            output_path,
            export_name,
            merged_routes,
            import_path="../../../map/map-types",
            include_comments=False,
        )
        print(
            f"Saved {len(merged_routes):4d} routes (+{len(new_routes)} new, {mode_label}) -> filtered/{output_path.name} ({export_name})"
        )

    # 2. Rewrite source files only if something was actually removed
    for file_path, export_name, original_routes in sources:
        remaining = [r for r in original_routes if r["id"] not in matched_ids]
        removed_count = len(original_routes) - len(remaining)
        if removed_count == 0:
            print(f"Unchanged {file_path.name}: kept {len(remaining):4d}")
            continue

        write_ts_file(
            file_path,
            export_name,
            remaining,
            import_path="../../../map/map-types",
            include_comments=True,
        )
        print(
            f"Updated {file_path.name}: removed {removed_count:4d}, kept {len(remaining):4d}"
        )

    update_filters_ts()

    print("Done!")


def validate_target_pairs(pairs: List[Dict[str, Any]]) -> None:
    """Sprawdza, czy nazwy w TARGET_PAIRS są unikalne."""
    names = [pair["name"] for pair in pairs]
    duplicates = [name for name, count in Counter(names).items() if count > 1]
    if duplicates:
        print(
            f"BŁĄD: Znaleziono zduplikowane nazwy w TARGET_PAIRS: {', '.join(duplicates)}",
            file=sys.stderr,
        )
        sys.exit(1)


if __name__ == "__main__":
    main()