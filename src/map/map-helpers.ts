/// <reference types="@types/google.maps" />

/** Wspólne ograniczenia widoku mapy świata */
export const WORLD_MAP_BOUNDS: google.maps.LatLngBoundsLiteral = {
  north: 85,
  south: -85,
  west: -180,
  east: 180,
};

export const WORLD_MAP_RESTRICTION: google.maps.MapRestriction = {
  latLngBounds: WORLD_MAP_BOUNDS,
  strictBounds: true,
};

/** Wylicza minimalny zoom, przy którym wysokość mapy świata >= wysokości kontenera */
export function getMinZoomForHeight(heightPx: number): number {
  const minZoom = Math.ceil(Math.log2(heightPx / 256));
  return Math.max(2, minZoom);
}

/** Wylicza skalę znacznika: zoom 1 -> 0.2, +0.1 na każdy poziom, max 1.0 (od zoom 9) */
export function getMarkerScale(zoom: number): number {
  const scale = 0.2 + (zoom - 1) * 0.1;
  return Math.min(1, Math.max(0.4, Number(scale.toFixed(2))));
}

/** Główny kolor markera / trasy / regionu */
export function getItemColor(typ?: string): string {
  if (typ === "c") return "#be4bdb";
  if (typ === "d") return "#12b886";
  if (typ === "n") return "#ff922b";
  if (typ === "l") return "#4c6ef5";
  return "#fa5252";
}

/** Kolor wewnętrznego kółka markera / uproszczonej trasy */
export function getMarkerInnerColor(typ?: string): string {
  if (typ === "c") return "#862e9c";
  if (typ === "d") return "#087f5b";
  if (typ === "n") return "#e8590c";
  if (typ === "l") return "#364fc7";
  return "#c92a2a";
}

/** Wylicza średni środek (centroid) dla listy punktów */
export function computePointsCenter(
  points: { lat: number; lng: number }[],
  fallback: google.maps.LatLngLiteral = { lat: 25.0, lng: 15.0 },
): google.maps.LatLngLiteral {
  if (!points.length) return fallback;
  return {
    lat: points.reduce((sum, p) => sum + p.lat, 0) / points.length,
    lng: points.reduce((sum, p) => sum + p.lng, 0) / points.length,
  };
}

/** Formatuje pojedynczy punkt do wklejenia w kodzie */
export function formatCoordLine(point: google.maps.LatLngLiteral): string {
  return `{ lat: ${point.lat}, lng: ${point.lng} },`;
}

/** Formatuje współrzędne jako etykietę debugową */
export function formatCoordLabel(point: google.maps.LatLngLiteral): string {
  return `${point.lat.toFixed(6)}, ${point.lng.toFixed(6)}`;
}

/** Kwadrat odległości euklidesowej (wystarcza do szybkiego znalezienia najbliższego punktu na ścieżce) */
function distSq(
  a: google.maps.LatLngLiteral,
  b: google.maps.LatLngLiteral,
): number {
  const dLat = a.lat - b.lat;
  const dLng = a.lng - b.lng;
  return dLat * dLat + dLng * dLng;
}

/** Znajduje indeks punktu w `path` leżącego najbliżej `target` */
export function findClosestPointIndex(
  path: google.maps.LatLngLiteral[],
  target: google.maps.LatLngLiteral,
): number {
  let bestIdx = 0;
  let bestDist = Infinity;

  for (let i = 0; i < path.length; i++) {
    const d = distSq(path[i], target);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }

  return bestIdx;
}

/**
 * Wycina z pełnej ścieżki odcinka (`path`) tylko fragment pomiędzy `from` i `to`.
 * Działa niezależnie od kierunku (A->B oraz B->A).
 */
export function slicePathBetweenStops(
  path: google.maps.LatLngLiteral[],
  from: google.maps.LatLngLiteral,
  to: google.maps.LatLngLiteral,
): google.maps.LatLngLiteral[] {
  if (path.length < 2) return path;

  const idxA = findClosestPointIndex(path, from);
  const idxB = findClosestPointIndex(path, to);

  const start = Math.min(idxA, idxB);
  const end = Math.max(idxA, idxB);

  return path.slice(start, end + 1);
}
