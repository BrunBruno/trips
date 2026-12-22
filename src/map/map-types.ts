/// <reference types="@types/google.maps" />
import type { Trip } from "../global-maps/routes/trips";
import type { Point, Position, SharedMapCameraProps } from "../types";

/* === HistoryMap === */
export type HistoryMapProps = SharedMapCameraProps & {
  position: Position;
  hoveredMarker?: number | null;
  isFromPhoto?: boolean;
  setHoveredMarker?: (markerIndex: number | null) => void;
  gestureHandling?: true;
};

/* === RegionsMap === */
export type RegionPoint = {
  placeId: string;
  cap: string;
  typ?: "l" | "n" | "d" | "b";
};

export type BoundaryFeatureType =
  | "COUNTRY"
  | "ADMINISTRATIVE_AREA_LEVEL_1"
  | "ADMINISTRATIVE_AREA_LEVEL_2"
  | "LOCALITY"
  | "POSTAL_CODE";

export type RegionsMapProps = SharedMapCameraProps & {
  regions: RegionPoint[];
  featureType?: BoundaryFeatureType;
  defaultCenter?: { lat: number; lng: number };
  defaultZoom?: number;
};

/* === RoutesMap === */
export type RoutePathPoint = google.maps.LatLngLiteral & {
  /** Gdy true, renderuje dodatkowy marker z labelką ze współrzędnymi */
  d?: boolean;
  /** Gdy true, pomija przy simplify - stacje początkowe */
  s?: boolean;
};

export type RoutePoint = {
  id: string;
  /** "l" = kolej/pociąg, "n" = samochód/autobus, "d" = pieszo/rower, brak = inne */
  typ?: "l" | "n" | "d" | "b" | "c";
  /** Dokładny przebieg trasy (współrzędne wzdłuż torów/ulic) */
  path?: RoutePathPoint[];
  /** Opcjonalnie zakodowany string z Google Routes API / Polyline */
  encodedPolyline?: string;
  /** Gdy true, oznacza uproszczoną trasę (renderowaną w przyciemnionym kolorze) */
  simp?: true;
};

export type MapPoint = Point & {
  color?: string;
  innerColor?: string;
  dimmed?: boolean;
};

export type RoutesMapProps = SharedMapCameraProps & {
  routes?: RoutePoint[];
  points?: MapPoint[];
  trips?: Trip[];
  defaultCenter?: { lat: number; lng: number };
  defaultZoom?: number;
};

export type SelectedRoute = {
  id: string;
  path: RoutePathPoint[];
};

export type PolylineEntry = {
  routeKey: string;
  polyline: google.maps.Polyline;
  baseWeight: number;
  baseOpacity: number;
  baseZIndex: number;
  color: string;
};
