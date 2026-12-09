/// <reference types="@types/google.maps" />
import { useEffect, useState } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";

export type RoutePoint = {
  id: string;
  /** "l" = kolej/pociąg, "n" = samochód/autobus, "d" = pieszo/rower, brak = inne */
  typ?: "l" | "n" | "d" | "b" | "c";
  /** Dokładny przebieg trasy (współrzędne wzdłuż torów/ulic) */
  path?: google.maps.LatLngLiteral[];
  /** Opcjonalnie zakodowany string z Google Routes API / Polyline */
  encodedPolyline?: string;
};

type RoutesMapProps = {
  routes: RoutePoint[];
  defaultCenter?: { lat: number; lng: number };
  defaultZoom?: number;
  /** Tryb debugowania: pokazuje markery dla wszystkich punktów path ze współrzędnymi po najechaniu */
  showPathMarkers?: true;
};

type DebugMarkerItem = {
  key: string;
  lat: number;
  lng: number;
  typ?: RoutePoint["typ"];
  routeId: string;
  pointIndex: number;
};

function getMinZoomForHeight(heightPx: number): number {
  const minZoom = Math.ceil(Math.log2(heightPx / 256));
  return Math.max(2, minZoom);
}

function getMarkerScale(zoom: number): number {
  const scale = 0.2 + (zoom - 1) * 0.1;
  return Math.min(1, Math.max(0.4, Number(scale.toFixed(2))));
}

function getRouteColor(typ?: RoutePoint["typ"]): string {
  if (typ === "d") return "#12b886"; // np. szlak pieszy / rower
  if (typ === "n") return "#ff922b"; // np. droga / samochód
  if (typ === "l") return "#4c6ef5"; // np. kolej / pociąg
  if (typ === "c") return "#be4bdb";
  return "#fa5252";
}

function getMarkerInnerColor(typ?: RoutePoint["typ"]): string {
  if (typ === "c") return "#862e9c";
  if (typ === "d") return "#087f5b";
  if (typ === "n") return "#e8590c";
  if (typ === "l") return "#364fc7";
  return "#c92a2a";
}

function RoutesLayer({
  routes,
  showPathMarkers = false,
  onZoomChange,
}: {
  routes: RoutePoint[];
  showPathMarkers?: boolean;
  onZoomChange?: (zoom: number) => void;
}) {
  const map = useMap();
  const geometryLib = useMapsLibrary("geometry");
  const [debugMarkers, setDebugMarkers] = useState<DebugMarkerItem[]>([]);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [currentZoom, setCurrentZoom] = useState<number>(10);

  // Nasłuchiwanie zoom_changed dla skalowania markerów debugujących
  useEffect(() => {
    if (!map || !showPathMarkers) return;

    const initialZoom = map.getZoom();
    if (initialZoom !== undefined) {
      setCurrentZoom(initialZoom);
      onZoomChange?.(initialZoom);
    }

    const listener = map.addListener("zoom_changed", () => {
      const z = map.getZoom();
      if (z !== undefined) {
        setCurrentZoom(z);
        onZoomChange?.(z);
      }
    });

    return () => {
      listener.remove();
    };
  }, [map, showPathMarkers, onZoomChange]);

  useEffect(() => {
    if (!map) return;

    const polylines: google.maps.Polyline[] = [];
    const collectedMarkers: DebugMarkerItem[] = [];

    routes.forEach((route) => {
      let decodedPath: google.maps.LatLngLiteral[] = [];

      if (route.path && route.path.length > 0) {
        decodedPath = route.path;
      } else if (route.encodedPolyline && geometryLib) {
        const decoded = geometryLib.encoding.decodePath(route.encodedPolyline);
        decodedPath = decoded.map((latLng) => ({
          lat: latLng.lat(),
          lng: latLng.lng(),
        }));
      }

      if (decodedPath.length === 0) return;

      if (showPathMarkers) {
        decodedPath.forEach((pt, idx) => {
          collectedMarkers.push({
            key: `${route.id}-${idx}`,
            lat: pt.lat,
            lng: pt.lng,
            typ: route.typ,
            routeId: route.id,
            pointIndex: idx,
          });
        });
      }

      const color = getRouteColor(route.typ);
      const baseWeight = 4;

      const polyline = new google.maps.Polyline({
        path: decodedPath,
        geodesic: true,
        strokeColor: color,
        strokeOpacity: 0.85,
        strokeWeight: baseWeight,
        zIndex: 10,
        map,
      });

      const overListener = polyline.addListener("mouseover", () => {
        map.getDiv().style.cursor = "pointer";
        polyline.setOptions({
          strokeWeight: baseWeight + 2.5,
          strokeOpacity: 1,
          zIndex: 20,
        });
      });

      const outListener = polyline.addListener("mouseout", () => {
        map.getDiv().style.cursor = "";
        polyline.setOptions({
          strokeWeight: baseWeight,
          strokeOpacity: 0.85,
          zIndex: 10,
        });
      });

      polylines.push(polyline);

      // Zapisujemy referencje do listenerów na obiekcie na potrzeby cleanupu
      (
        polyline as unknown as { _listeners: google.maps.MapsEventListener[] }
      )._listeners = [overListener, outListener];
    });

    setDebugMarkers(showPathMarkers ? collectedMarkers : []);

    return () => {
      polylines.forEach((polyline) => {
        const listeners = (
          polyline as unknown as {
            _listeners?: google.maps.MapsEventListener[];
          }
        )._listeners;
        listeners?.forEach((l) => l.remove());
        polyline.setMap(null);
      });
    };
  }, [map, geometryLib, routes, showPathMarkers]);

  if (!showPathMarkers || debugMarkers.length === 0) {
    return null;
  }

  const markerScale = getMarkerScale(currentZoom);

  return (
    <>
      {debugMarkers.map((marker, idx) => {
        const isCurrentHovered = hoveredKey === marker.key;
        const coordsLabel = `${Number(marker.lat.toFixed(6))}, ${Number(marker.lng.toFixed(6))}`;

        return (
          <AdvancedMarker
            key={marker.key}
            position={{ lat: marker.lat, lng: marker.lng }}
            zIndex={isCurrentHovered ? 1000 : 30 + idx}
            onMouseEnter={() => setHoveredKey(marker.key)}
            onMouseLeave={() => setHoveredKey(null)}
          >
            <div
              className={`map-marker-label${isCurrentHovered ? " active" : ""}`}
              style={{
                transform: `scale(${markerScale})`,
                transformOrigin: "bottom center",
                transition: "transform 0.15s ease-out",
              }}
            >
              <svg
                viewBox="-4 0 36 36"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                style={marker.typ === "b" ? { filter: "brightness(50%)" } : {}}
              >
                <g stroke="none" fill="none">
                  <g
                    id="Vivid-Icons"
                    transform="translate(-125.000000, -643.000000)"
                  >
                    <g id="Icons" transform="translate(37.000000, 169.000000)">
                      <g
                        id="map-marker"
                        transform="translate(78.000000, 468.000000)"
                      >
                        <g transform="translate(10.000000, 6.000000)">
                          <path
                            d="M14,0 C21.732,0 28,5.641 28,12.6 C28,23.963 14,36 14,36 C14,36 0,24.064 0,12.6 C0,5.641 6.268,0 14,0 Z"
                            fill={getRouteColor(marker.typ)}
                          ></path>
                          <circle
                            fill={getMarkerInnerColor(marker.typ)}
                            fillRule="nonzero"
                            cx="14"
                            cy="14"
                            r="7"
                          ></circle>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
              <span>{coordsLabel}</span>
            </div>
          </AdvancedMarker>
        );
      })}
    </>
  );
}

export function RoutesMap({
  routes,
  defaultCenter = { lat: 50.28, lng: 18.85 },
  defaultZoom = 10,
  showPathMarkers,
}: RoutesMapProps) {
  // showPathMarkers = true;

  const [minZoom, setMinZoom] = useState<number>(() =>
    typeof window !== "undefined" ? getMinZoomForHeight(window.innerHeight) : 3,
  );

  const initialZoom = Math.max(defaultZoom, minZoom);

  useEffect(() => {
    const handleResize = () => {
      setMinZoom(getMinZoomForHeight(window.innerHeight));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <APIProvider apiKey={API_KEY}>
      <GoogleMap
        defaultCenter={defaultCenter}
        defaultZoom={initialZoom}
        minZoom={minZoom}
        restriction={{
          latLngBounds: {
            north: 85,
            south: -85,
            west: -180,
            east: 180,
          },
          strictBounds: true,
        }}
        mapId={MAP_ID}
        disableDefaultUI={true}
        gestureHandling="all"
        style={{ width: "100%", height: "100%" }}
      >
        <RoutesLayer
          routes={routes}
          showPathMarkers={showPathMarkers ? showPathMarkers : false}
        />
      </GoogleMap>
    </APIProvider>
  );
}
