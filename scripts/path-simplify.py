#!/usr/bin/env python3
import re
import sys
from pathlib import Path
from collections import defaultdict

# Ścieżki względem folderu root projektu (skrypt jest w root/scripts/)
ROOT_DIR = Path(__file__).resolve().parent.parent

# Domyślne pliki, jeśli nie podasz argumentów w CLI
DEFAULT_FILES = [
    # ROOT_DIR / "src" / "global-maps" / "routes" / "silesia-car.ts",
    # ROOT_DIR / "src" / "global-maps" / "routes" / "pl" / "pl-train.ts",
    ROOT_DIR / "src" / "global-maps" / "routes" / "pl" / "pl-busses.ts",
    ROOT_DIR / "src" / "global-maps" / "routes" / "pl" / "pl-tram.ts",
    # ROOT_DIR / "src" / "global-maps" / "routes" / "eu" / "eu-train.ts",
    # ROOT_DIR / "src" / "global-maps" / "routes" / "eu" / "eu-busses.ts",
    # ROOT_DIR / "src" / "global-maps" / "routes" / "world" / "norway-routes.ts",
    # ROOT_DIR / "src" / "global-maps" / "routes" / "world" / "sri-lanka-routes.ts",
    # ROOT_DIR / "src" / "global-maps" / "routes" / "world" / "bali-routes.ts",
    # ROOT_DIR / "src" / "global-maps" / "routes" / "world" / "crete-routes.ts",
]

# Wyciąga nazwę eksportowanej tablicy, np. "export const plTrainRoutes: RoutePoint[] = ["
EXPORT_HEADER_RE = re.compile(
    r"^(.*?export\s+const\s+\w+\s*:\s*RoutePoint\[\]\s*=\s*\[)",
    re.DOTALL,
)

# Wyciąga pojedynczy obiekt trasy { ... path: [ ... ] ... }
ROUTE_OBJ_RE = re.compile(
    r"\{([^{}]*?path\s*:\s*\[(.*?)\][^{}]*?)\}",
    re.DOTALL,
)

# Wyciąga właściwość typ: "l" / 'n' itp.
TYP_RE = re.compile(r'\btyp\s*:\s*["\']([^"\']+)["\']')

# Wyciąga pojedynczy punkt wraz z opcjonalnym komentarzem na końcu tej samej linii
POINT_WITH_COMMENT_RE = re.compile(
    r"\{\s*lat:\s*(-?\d+(?:\.\d+)?)\s*,\s*lng:\s*(-?\d+(?:\.\d+)?)(.*?)\}"
    r"(?:\s*,)?[ \t]*(?://([^\n]*))?",
)


def key_of(point: dict) -> tuple[float, float]:
    """Klucz współrzędnych porównywany dokładnie do 6. miejsca po przecinku."""
    return (round(point["lat"], 6), round(point["lng"], 6))


def fmt_num(val: float) -> str:
    """Formatuje liczbę do max 6 miejsc po przecinku bez zbędnych zer na końcu."""
    s = f"{round(val, 6):.6f}".rstrip("0").rstrip(".")
    return s if s != "-0" else "0"


def fmt_coord(k: tuple[float, float]) -> str:
    return f"{fmt_num(k[0])},{fmt_num(k[1])}"


def extract_comments(text: str) -> list[str]:
    """Wyciąga komentarze // oraz /* ... */ z tekstu pomiędzy obiektami tras."""
    comments: list[str] = []
    for line in text.splitlines():
        stripped = line.strip()
        if stripped.startswith("//") or stripped.startswith("/*"):
            comments.append(stripped)
    return comments


def parse_ts_file(content: str) -> tuple[str, list[dict], list[str], str]:
    header_match = EXPORT_HEADER_RE.search(content)
    if not header_match:
        raise ValueError("Nie znaleziono nagłówka 'export const ...: RoutePoint[] = ['")

    header = header_match.group(1)
    body_start = header_match.end()

    # Znajdź zamykający nawias tablicy '];', żeby zachować ewentualne notatki na końcu pliku
    closing_idx = content.rfind("];")
    if closing_idx == -1 or closing_idx < body_start:
        body = content[body_start:]
        trailing = ""
    else:
        body = content[body_start:closing_idx]
        trailing = content[closing_idx + 2 :].strip()

    routes: list[dict] = []
    cursor = 0

    for route_match in ROUTE_OBJ_RE.finditer(body):
        # Komentarze stojące przed tym obiektem trasy
        between_text = body[cursor : route_match.start()]
        leading_comments = extract_comments(between_text)
        cursor = route_match.end()

        full_obj = route_match.group(1)
        path_block = route_match.group(2)

        typ_match = TYP_RE.search(full_obj)
        typ_val = typ_match.group(1) if typ_match else None

        pts: list[dict] = []
        for m in POINT_WITH_COMMENT_RE.finditer(path_block):
            lat = round(float(m.group(1)), 6)
            lng = round(float(m.group(2)), 6)
            extra = m.group(3)
            raw_comment = (m.group(4) or "").strip()
            has_d = bool(re.search(r"\bd\s*:\s*true\b", extra))
            has_s = bool(re.search(r"\bs\s*:\s*true\b", extra))

            pt = {"lat": lat, "lng": lng}
            if has_d:
                pt["d"] = True
            if has_s:
                pt["s"] = True
            if raw_comment:
                pt["comment"] = raw_comment

            # Pomiń identyczne punkty występujące bezpośrednio po sobie
            if pts and key_of(pts[-1]) == key_of(pt):
                if has_d:
                    pts[-1]["d"] = True
                if has_s:
                    pts[-1]["s"] = True
                if raw_comment and not pts[-1].get("comment"):
                    pts[-1]["comment"] = raw_comment
                continue

            pts.append(pt)

        if len(pts) >= 2:
            routes.append(
                {
                    "typ": typ_val,
                    "path": pts,
                    "leading_comments": leading_comments,
                }
            )

    # Komentarze znajdujące się po ostatniej trasie, ale jeszcze przed '];'
    trailing_comments = extract_comments(body[cursor:])

    return header, routes, trailing_comments, trailing


def merge_degree2_nodes(segments: list[dict]) -> list[dict]:
    """Scala pary odcinków spotykających się w dwustyku (węźle stopnia 2)."""
    segs = [
        {
            "typ": s["typ"],
            "path": [dict(pt) for pt in s["path"]],
            "leading_comments": list(s.get("leading_comments", [])),
        }
        for s in segments
    ]

    while True:
        # Mapa: współrzędna -> lista indeksów odcinków mających tam początek lub koniec
        endpoint_map: dict[tuple[float, float], list[int]] = defaultdict(list)
        for idx, seg in enumerate(segs):
            path = seg["path"]
            start_k = key_of(path[0])
            end_k = key_of(path[-1])
            endpoint_map[start_k].append(idx)
            endpoint_map[end_k].append(idx)

        merged_any = False
        for node, incident in endpoint_map.items():
            # Interesują nas tylko dokładnie dwa różne odcinki w tym węźle (dwustyk)
            if len(incident) != 2 or incident[0] == incident[1]:
                continue

            i1, i2 = incident
            seg1 = segs[i1]
            seg2 = segs[i2]

            # Nie łącz odcinków o różnym typie (np. train "l" vs bus "n")
            if seg1["typ"] != seg2["typ"]:
                continue

            p1 = seg1["path"]
            p2 = seg2["path"]

            # Ustaw p1 tak, aby kończył się w `node`
            if key_of(p1[0]) == node and key_of(p1[-1]) != node:
                p1 = list(reversed(p1))

            # Ustaw p2 tak, aby zaczynał się w `node`
            if key_of(p2[-1]) == node and key_of(p2[0]) != node:
                p2 = list(reversed(p2))

            # Nie scalaj węzłów oznaczonych flagą `s: true`
            if p1[-1].get("s") or p2[0].get("s"):
                continue

            # Połącz punkt styku zachowując komentarz oraz flagi `d` i `s`
            join_pt = dict(p1[-1])
            if p2[0].get("d"):
                join_pt["d"] = True
            if p2[0].get("s"):
                join_pt["s"] = True
            if not join_pt.get("comment") and p2[0].get("comment"):
                join_pt["comment"] = p2[0]["comment"]

            merged_path = p1[:-1] + [join_pt] + p2[1:]

            # Połącz komentarze stojące przed obydwoma odcinkami
            combined_comments = list(seg1.get("leading_comments", []))
            for c in seg2.get("leading_comments", []):
                if c not in combined_comments:
                    combined_comments.append(c)

            # Podmień seg1 na scalony i usuń seg2
            segs[i1] = {
                "typ": seg1["typ"],
                "path": merged_path,
                "leading_comments": combined_comments,
            }
            del segs[i2]
            merged_any = True
            break  # Zaczynamy skanowanie od nowa po zmianie indeksów

        if not merged_any:
            break

    return segs


def split_and_simplify(routes: list[dict]) -> list[dict]:
    # 1. Policz wystąpienia współrzędnych i zbierz znane komentarze stacji dla każdego węzła
    point_routes: dict[tuple[float, float], set[int]] = defaultdict(set)
    point_total_count: dict[tuple[float, float], int] = defaultdict(int)
    endpoints: set[tuple[float, float]] = set()
    forced_split_nodes: set[tuple[float, float]] = set()
    node_comments: dict[tuple[float, float], str] = {}

    for r_idx, route in enumerate(routes):
        path = route["path"]
        endpoints.add(key_of(path[0]))
        endpoints.add(key_of(path[-1]))
        for pt in path:
            k = key_of(pt)
            point_routes[k].add(r_idx)
            point_total_count[k] += 1
            if pt.get("s"):
                forced_split_nodes.add(k)
            if pt.get("comment") and k not in node_comments:
                node_comments[k] = pt["comment"]

    # Węzeł podziału: początek/koniec trasy, skrzyżowanie (>= 2 trasy), pętla lub punkt z `s: true`
    split_nodes: set[tuple[float, float]] = set(endpoints) | forced_split_nodes
    for k in point_total_count:
        if len(point_routes[k]) > 1 or point_total_count[k] > 1:
            split_nodes.add(k)

    # 2. Podziel każdą trasę na odcinki między kolejnymi split_nodes
    segments: list[dict] = []
    for route in routes:
        path = route["path"]
        typ_val = route["typ"]
        route_comments = list(route.get("leading_comments", []))
        current_seg = [dict(path[0])]

        for pt in path[1:]:
            pt_copy = dict(pt)
            if key_of(pt_copy) in forced_split_nodes:
                pt_copy["s"] = True
            current_seg.append(pt_copy)
            if key_of(pt_copy) in split_nodes:
                if len(current_seg) >= 2:
                    segments.append(
                        {
                            "typ": typ_val,
                            "path": current_seg,
                            "leading_comments": route_comments,
                        }
                    )
                    route_comments = []  # tylko przed pierwszym odcinkiem z tej trasy
                current_seg = [dict(pt_copy)]

    # 3. Usuń zduplikowane odcinki (niezależnie od kierunku A->B vs B->A),
    # ale uzupełnij brakujące komentarze ze stacji z duplikatów
    unique_segments: list[dict] = []
    seen_edges: dict[tuple[tuple[float, float], ...], dict] = {}

    for seg in segments:
        path = seg["path"]
        coords = tuple(key_of(pt) for pt in path)
        if len(coords) < 2:
            continue

        # Upewnij się, że węzły mają przypisany komentarz oraz flagę `s`, jeśli gdziekolwiek istniały
        for pt in path:
            k = key_of(pt)
            if not pt.get("comment") and k in node_comments:
                pt["comment"] = node_comments[k]
            if k in forced_split_nodes:
                pt["s"] = True

        rev_coords = coords[::-1]
        canonical = min(coords, rev_coords)

        if canonical in seen_edges:
            existing = seen_edges[canonical]
            if not existing["typ"] and seg["typ"]:
                existing["typ"] = seg["typ"]
            for c in seg.get("leading_comments", []):
                if c not in existing["leading_comments"]:
                    existing["leading_comments"].append(c)
            continue

        seen_edges[canonical] = seg
        unique_segments.append(seg)

    # 4. Na końcu scal wszystkie niepotrzebne dwustyki (węzły stopnia 2), pomijając `s: true`
    return merge_degree2_nodes(unique_segments)


def format_ts_output(
    header: str,
    segments: list[dict],
    trailing_comments: list[str],
    trailing: str,
) -> str:
    lines = [header]

    for seg in segments:
        for comment in seg.get("leading_comments", []):
            lines.append(f"  {comment}")

        path = seg["path"]
        start_id = fmt_coord(key_of(path[0]))
        end_id = fmt_coord(key_of(path[-1]))
        route_id = f"{start_id}->{end_id}"

        lines.append("  {")
        lines.append(f'    id: "{route_id}",')
        if seg.get("typ") is not None:
            lines.append(f'    typ: "{seg["typ"]}",')
        lines.append("    path: [")
        for pt in path:
            lat_s = fmt_num(pt["lat"])
            lng_s = fmt_num(pt["lng"])
            d_part = ", d: true" if pt.get("d") else ""
            s_part = ", s: true" if pt.get("s") else ""
            c_part = f" // {pt['comment']}" if pt.get("comment") else ""
            lines.append(f"      {{ lat: {lat_s}, lng: {lng_s}{d_part}{s_part} }},{c_part}")
        lines.append("    ],")
        lines.append("  },")

    for comment in trailing_comments:
        lines.append(f"  {comment}")

    lines.append("];")
    if trailing:
        lines.append("")
        lines.append(trailing)
    lines.append("")
    return "\n".join(lines)


def process_file(target_file: Path) -> None:
    if not target_file.exists():
        print(f"Pominięto (nie znaleziono pliku): {target_file}", file=sys.stderr)
        return

    original_content = target_file.read_text(encoding="utf-8")
    header, routes, trailing_comments, trailing = parse_ts_file(original_content)
    segments = split_and_simplify(routes)

    output = format_ts_output(header, segments, trailing_comments, trailing)
    target_file.write_text(output, encoding="utf-8")

    print(
        f"Gotowe! [{target_file.name}] {len(routes)} tras -> "
        f"{len(segments)} unikalnych odcinków"
    )


def main() -> None:
    if len(sys.argv) > 1:
        targets = [Path(arg).resolve() for arg in sys.argv[1:]]
    else:
        targets = DEFAULT_FILES

    for target in targets:
        process_file(target)


if __name__ == "__main__":
    main()