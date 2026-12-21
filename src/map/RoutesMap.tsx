/// <reference types="@types/google.maps" />
import { useEffect, useState } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import type { Point, SharedMapCameraProps } from "../types";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";

export type RoutePathPoint = google.maps.LatLngLiteral & {
  /** Gdy true, renderuje dodatkowy marker z labelką ze współrzędnymi */
  d?: boolean;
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

type RoutesMapProps = SharedMapCameraProps & {
  routes?: RoutePoint[];
  points?: MapPoint[];
  defaultCenter?: { lat: number; lng: number };
  defaultZoom?: number;
};

type SelectedRoute = {
  id: string;
  path: RoutePathPoint[];
};

function getMinZoomForHeight(heightPx: number): number {
  const minZoom = Math.ceil(Math.log2(heightPx / 256));
  return Math.max(2, minZoom);
}

function getMarkerScale(zoom: number): number {
  const scale = 0.2 + (zoom - 1) * 0.1;
  return Math.min(1, Math.max(0.4, Number(scale.toFixed(2))));
}

function getItemColor(typ?: string): string {
  if (typ === "d") return "#12b886";
  if (typ === "n") return "#ff922b";
  if (typ === "l") return "#4c6ef5";
  if (typ === "c") return "#be4bdb";
  return "#fa5252";
}

function getMarkerInnerColor(typ?: string): string {
  if (typ === "c") return "#862e9c";
  if (typ === "d") return "#087f5b";
  if (typ === "n") return "#e8590c";
  if (typ === "l") return "#364fc7";
  return "#c92a2a";
}

function formatCoordLine(point: google.maps.LatLngLiteral): string {
  return `{ lat: ${point.lat}, lng: ${point.lng} },`;
}

function DraftRoutePanel({
  draftPath,
  onUndo,
  onClear,
}: {
  draftPath: google.maps.LatLngLiteral[];
  onUndo: () => void;
  onClear: () => void;
}) {
  const [copied, setCopied] = useState(false);

  if (draftPath.length === 0) return null;

  const formattedList = draftPath.map(formatCoordLine).join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedList);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: "absolute",
        top: 16,
        right: 16,
        zIndex: 2000,
        width: "280px",
        maxHeight: "calc(100% - 32px)",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)",
        padding: "10px 12px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: "12px",
        color: "#202124",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: 600,
        }}
      >
        <span>Nowa trasa ({draftPath.length} pkt)</span>
      </div>

      <pre
        style={{
          margin: 0,
          padding: "8px",
          backgroundColor: "#f8f9fa",
          borderRadius: "6px",
          border: "1px solid #e9ecef",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: "11px",
          maxHeight: "180px",
          overflowY: "auto",
          whiteSpace: "pre",
          userSelect: "all",
        }}
      >
        {formattedList}
      </pre>

      <div style={{ display: "flex", gap: "6px" }}>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            flex: 1,
            padding: "6px 8px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: copied ? "#12b886" : "#212529",
            color: "#ffffff",
            fontWeight: 600,
            fontSize: "12px",
            cursor: "pointer",
          }}
        >
          {copied ? "✓ Skopiowano" : "Kopiuj listę"}
        </button>
        <button
          type="button"
          onClick={onUndo}
          style={{
            padding: "6px 8px",
            borderRadius: "6px",
            border: "1px solid #dee2e6",
            backgroundColor: "#ffffff",
            color: "#202124",
            fontSize: "12px",
            cursor: "pointer",
          }}
        >
          Cofnij
        </button>
        <button
          type="button"
          onClick={onClear}
          style={{
            padding: "6px 8px",
            borderRadius: "6px",
            border: "1px solid #ffc9c9",
            backgroundColor: "#fff5f5",
            color: "#c92a2a",
            fontSize: "12px",
            cursor: "pointer",
          }}
        >
          Wyczyść
        </button>
      </div>
    </div>
  );
}

function MapContent({
  routes = [],
  points = [],
  initialZoom,
  draftPath,
  onAddDraftPoint,
}: {
  routes?: RoutePoint[];
  points?: MapPoint[];
  initialZoom: number;
  draftPath: google.maps.LatLngLiteral[];
  onAddDraftPoint: (point: google.maps.LatLngLiteral) => void;
}) {
  const map = useMap();
  const geometryLib = useMapsLibrary("geometry");
  const [currentZoom, setCurrentZoom] = useState<number>(initialZoom);
  const [hoveredMarkerIndex, setHoveredMarkerIndex] = useState<number | null>(
    null,
  );
  const [selectedRoute, setSelectedRoute] = useState<SelectedRoute | null>(
    null,
  );

  // Nasłuchiwanie zoom_changed dla skalowania markerów
  useEffect(() => {
    if (!map) return;

    const z = map.getZoom();
    if (z !== undefined) setCurrentZoom(z);

    const listener = map.addListener("zoom_changed", () => {
      const nextZoom = map.getZoom();
      if (nextZoom !== undefined) setCurrentZoom(nextZoom);
    });

    return () => listener.remove();
  }, [map]);

  // Blokowanie przesuwania mapy PPM (zostawia LPM i nie psuje eventu rightclick)
  useEffect(() => {
    if (!map) return;

    const mapDiv = map.getDiv();

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 2) {
        map.setOptions({ draggable: false });
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (e.button === 2) {
        map.setOptions({ draggable: true });
      }
    };

    const handleWindowBlur = () => {
      map.setOptions({ draggable: true });
    };

    // capture: true gwarantuje, że wykona się przed wewnętrznym handlerem mapy
    mapDiv.addEventListener("mousedown", handleMouseDown, { capture: true });
    window.addEventListener("mouseup", handleMouseUp, { capture: true });
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      mapDiv.removeEventListener("mousedown", handleMouseDown, {
        capture: true,
      });
      window.removeEventListener("mouseup", handleMouseUp, { capture: true });
      window.removeEventListener("blur", handleWindowBlur);
      map.setOptions({ draggable: true });
    };
  }, [map]);

  // Dodawanie punktu do listy pod PPM na mapie oraz czyszczenie zaznaczonej trasy na LPM w tło
  useEffect(() => {
    if (!map) return;

    const rightClickListener = map.addListener(
      "rightclick",
      (e: google.maps.MapMouseEvent) => {
        if (!e.latLng) return;

        const lat = Number(e.latLng.lat().toFixed(6));
        const lng = Number(e.latLng.lng().toFixed(6));

        onAddDraftPoint({ lat, lng });
      },
    );

    const clickListener = map.addListener("click", () => {
      setSelectedRoute(null);
    });

    return () => {
      rightClickListener.remove();
      clickListener.remove();
    };
  }, [map, onAddDraftPoint]);

  // Rysowanie tras (Polyline)
  useEffect(() => {
    if (!map) return;

    const polylines: google.maps.Polyline[] = [];

    routes.forEach((route, routeIndex) => {
      let decodedPath: RoutePathPoint[] = [];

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

      const color = route.simp
        ? getMarkerInnerColor(route.typ)
        : getItemColor(route.typ);
      const baseWeight = 4;
      const baseOpacity = route.simp ? 0.3 : 0.85;
      const baseZIndex = route.simp ? 5 : 10;
      const routeKey = route.id || `route-${routeIndex}`;

      const polyline = new google.maps.Polyline({
        path: decodedPath,
        geodesic: true,
        strokeColor: color,
        strokeOpacity: baseOpacity,
        strokeWeight: baseWeight,
        zIndex: baseZIndex,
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
          strokeOpacity: baseOpacity,
          zIndex: baseZIndex,
        });
      });

      const clickListener = polyline.addListener("click", () => {
        setSelectedRoute((prev) =>
          prev?.id === routeKey ? null : { id: routeKey, path: decodedPath },
        );
      });

      const rightClickListener = polyline.addListener(
        "rightclick",
        (e: google.maps.PolyMouseEvent) => {
          google.maps.event.trigger(map, "rightclick", e);
        },
      );

      polylines.push(polyline);

      (
        polyline as unknown as { _listeners: google.maps.MapsEventListener[] }
      )._listeners = [
        overListener,
        outListener,
        clickListener,
        rightClickListener,
      ];
    });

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
  }, [map, geometryLib, routes]);

  // Rysowanie roboczej trasy (czarna linia) z listy PPM
  useEffect(() => {
    if (!map || draftPath.length === 0) return;

    const draftPolyline = new google.maps.Polyline({
      path: draftPath,
      geodesic: true,
      strokeColor: "#000000",
      strokeOpacity: 0.9,
      strokeWeight: 4,
      zIndex: 100,
      map,
    });

    const rightClickListener = draftPolyline.addListener(
      "rightclick",
      (e: google.maps.PolyMouseEvent) => {
        google.maps.event.trigger(map, "rightclick", e);
      },
    );

    return () => {
      rightClickListener.remove();
      draftPolyline.setMap(null);
    };
  }, [map, draftPath]);

  const markerScale = getMarkerScale(currentZoom);

  // Zbieramy punkty z route.path, które mają ustawione d: true
  const debugPathPoints = routes.flatMap((route) =>
    (route.path ?? [])
      .map((point, pointIndex) => ({
        routeId: route.id,
        pointIndex,
        point,
      }))
      .filter(({ point }) => Boolean(point.d)),
  );

  return (
    <>
      {points.map((point, index) => {
        if (point.typ === "x") return null;
        const isCurrentHovered = hoveredMarkerIndex === index;

        const fillColor = point.color ?? getItemColor(point.typ);
        const innerFillColor =
          point.innerColor ?? getMarkerInnerColor(point.typ);
        const isDimmed = point.dimmed ?? point.typ === "b";

        return (
          <AdvancedMarker
            key={`${point.cap}-${point.lat}-${point.lng}-${index}`}
            position={{ lat: point.lat, lng: point.lng }}
            zIndex={isCurrentHovered ? 1000 : 30 + index}
            onMouseEnter={() => setHoveredMarkerIndex(index)}
            onMouseLeave={() => setHoveredMarkerIndex(null)}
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
                style={isDimmed ? { filter: "brightness(50%)" } : {}}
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
                            fill={fillColor}
                          />
                          <circle
                            fill={innerFillColor}
                            fillRule="nonzero"
                            cx="14"
                            cy="14"
                            r="7"
                          />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
              <span>{point.cap}</span>
            </div>
          </AdvancedMarker>
        );
      })}

      {/* Markery dla punktów w route.path z flagą d: true */}
      {debugPathPoints.map(({ routeId, pointIndex, point }) => (
        <AdvancedMarker
          key={`path-debug-${routeId}-${pointIndex}-${point.lat}-${point.lng}`}
          position={{ lat: point.lat, lng: point.lng }}
          zIndex={90 + pointIndex}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2px",
              transform: "translate(0, 50%)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                backgroundColor: "#212529",
                color: "#ffffff",
                padding: "2px 6px",
                borderRadius: "4px",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "10px",
                whiteSpace: "nowrap",
                boxShadow: "0 2px 6px rgba(0, 0, 0, 0.25)",
              }}
            >
              {point.lat.toFixed(6)}, {point.lng.toFixed(6)}
            </div>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#212529",
                border: "2px solid #ffffff",
                boxShadow: "0 1px 4px rgba(0, 0, 0, 0.4)",
              }}
            />
          </div>
        </AdvancedMarker>
      ))}

      {/* Wszystkie punkty aktualnie klikniętej trasy */}
      {selectedRoute?.path.map((point, pointIndex) => {
        if (point.d) return null; // już wyrenderowany wyżej

        return (
          <AdvancedMarker
            key={`selected-route-${selectedRoute.id}-${pointIndex}-${point.lat}-${point.lng}`}
            position={{ lat: point.lat, lng: point.lng }}
            zIndex={95 + pointIndex}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "2px",
                transform: "translate(0, 50%)",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  backgroundColor: "#1864ab",
                  color: "#ffffff",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "10px",
                  whiteSpace: "nowrap",
                  boxShadow: "0 2px 6px rgba(0, 0, 0, 0.25)",
                }}
              >
                {point.lat.toFixed(6)}, {point.lng.toFixed(6)}
              </div>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#1864ab",
                  border: "2px solid #ffffff",
                  boxShadow: "0 1px 4px rgba(0, 0, 0, 0.4)",
                }}
              />
            </div>
          </AdvancedMarker>
        );
      })}

      {/* Małe czarne kropki w miejscach klikniętych PPM (widoczne też dla pojedynczego punktu) */}
      {draftPath.map((point, index) => (
        <AdvancedMarker
          key={`draft-${point.lat}-${point.lng}-${index}`}
          position={point}
          zIndex={110 + index}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#000000",
              border: "2px solid #ffffff",
              boxShadow: "0 1px 4px rgba(0, 0, 0, 0.4)",
              transform: "translate(0, 50%)",
            }}
          />
        </AdvancedMarker>
      ))}
    </>
  );
}

export function RoutesMap({
  routes,
  points,
  defaultCenter = { lat: 50.28, lng: 18.85 },
  defaultZoom = 4,
  camera,
  onCameraChange,
}: RoutesMapProps) {
  const [minZoom, setMinZoom] = useState<number>(() =>
    typeof window !== "undefined" ? getMinZoomForHeight(window.innerHeight) : 3,
  );
  const [draftPath, setDraftPath] = useState<google.maps.LatLngLiteral[]>([]);

  const resolvedCenter = camera?.center ?? defaultCenter;
  const resolvedZoom = Math.max(camera?.zoom ?? defaultZoom, minZoom);

  useEffect(() => {
    const handleResize = () => {
      setMinZoom(getMinZoomForHeight(window.innerHeight));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleAddDraftPoint = (point: google.maps.LatLngLiteral) => {
    setDraftPath((prev) => [...prev, point]);
  };

  const handleUndoDraftPoint = () => {
    setDraftPath((prev) => prev.slice(0, -1));
  };

  const handleClearDraftPath = () => {
    setDraftPath([]);
  };

  return (
    <APIProvider apiKey={API_KEY}>
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <GoogleMap
          defaultCenter={resolvedCenter}
          defaultZoom={resolvedZoom}
          minZoom={minZoom}
          disableDoubleClickZoom={true}
          onCameraChanged={(ev) => {
            onCameraChange?.({
              center: ev.detail.center,
              zoom: ev.detail.zoom,
            });
          }}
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
          <MapContent
            routes={routes}
            points={points}
            initialZoom={resolvedZoom}
            draftPath={draftPath}
            onAddDraftPoint={handleAddDraftPoint}
          />
          <DraftRoutePanel
            draftPath={draftPath}
            onUndo={handleUndoDraftPoint}
            onClear={handleClearDraftPath}
          />
        </GoogleMap>
      </div>
    </APIProvider>
  );
}
