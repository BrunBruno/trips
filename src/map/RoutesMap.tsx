/// <reference types="@types/google.maps" />
import { useEffect, useMemo, useRef, useState } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import type {
  MapPoint,
  PolylineEntry,
  RoutePathPoint,
  RoutePoint,
  RoutesMapProps,
  SelectedRoute,
} from "./map-types";
import {
  WORLD_MAP_RESTRICTION,
  formatCoordLabel,
  formatCoordLine,
  getItemColor,
  getMarkerInnerColor,
  getMarkerScale,
  getMinZoomForHeight,
} from "./map-helpers";
import "./map-styles.css";
import type { Trip } from "../global-maps/routes/trips";
import GetSvg from "../svg/svg/GetSvg";

// CONFIG
const SHOW_SELECTED_ROUTE_COORDS = false;
const SHOW_ROUTE_ENDPOINTS = false;

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";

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
      className="draft-route-panel"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="draft-route-panel__header">
        <span>Nowa trasa ({draftPath.length} pkt)</span>
      </div>

      <pre className="draft-route-panel__code">{formattedList}</pre>

      <div className="draft-route-panel__actions">
        <button
          type="button"
          onClick={handleCopy}
          className={`draft-route-panel__btn draft-route-panel__btn--copy${
            copied ? " copied" : ""
          }`}
        >
          {copied ? "✓ Skopiowano" : "Kopiuj listę"}
        </button>
        <button
          type="button"
          onClick={onUndo}
          className="draft-route-panel__btn draft-route-panel__btn--undo"
        >
          Cofnij
        </button>
        <button
          type="button"
          onClick={onClear}
          className="draft-route-panel__btn draft-route-panel__btn--clear"
        >
          Wyczyść
        </button>
      </div>
    </div>
  );
}

function HighlightedTripsPanel({
  trips,
  selectedTripIndex,
  onSelectTrip,
  onClear,
}: {
  trips: Trip[];
  selectedTripIndex: number | null;
  onSelectTrip: (index: number) => void;
  onClear: () => void;
}) {
  if (trips.length === 0) return null;

  return (
    <div className="trips-panel">
      <div className="trips-panel__header">
        <span>Powiązane podróże ({trips.length})</span>
        <button
          type="button"
          onClick={onClear}
          className="trips-panel__close"
          title="Wyczyść zaznaczenie"
        >
          ✕
        </button>
      </div>

      <div className="trips-panel__list">
        {trips.map((trip, index) => {
          const separator = trip.twoWay ? "⇄" : "→";
          const isSelected = selectedTripIndex === index;
          const fullTitle = trip.stops
            .map((stop) => stop.name)
            .join(` ${separator} `);

          return (
            <button
              key={`${fullTitle}-${index}`}
              type="button"
              onClick={() => onSelectTrip(index)}
              className={`trips-panel__item${
                isSelected ? " trips-panel__item--active" : ""
              }`}
              title={fullTitle}
            >
              <div className="trips-panel__item-title">
                <GetSvg t={trip.type} c={"#fff"} />
                <div className="trips-panel__item-route">
                  {trip.stops.map((stop, stopIdx) => (
                    <span
                      key={`${stop.name}-${stopIdx}`}
                      className="trips-panel__stop-segment"
                    >
                      <span className="trips-panel__stop-name">
                        {stop.name}
                      </span>
                      {stopIdx < trip.stops.length - 1 && (
                        <span className="trips-panel__separator">
                          {separator}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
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
  highlightedTrips,
  onSelectRouteId,
}: {
  routes?: RoutePoint[];
  points?: MapPoint[];
  initialZoom: number;
  draftPath: google.maps.LatLngLiteral[];
  onAddDraftPoint: (point: google.maps.LatLngLiteral) => void;
  highlightedTrips: Trip[];
  onSelectRouteId: (routeId: string | null) => void;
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

  // Referencje do polilinii, aby aktualizować ich styl bez przerysowywania całej mapy
  const polylinesRef = useRef<PolylineEntry[]>([]);
  const onSelectRouteIdRef = useRef(onSelectRouteId);
  onSelectRouteIdRef.current = onSelectRouteId;

  const highlightedRouteIds = useMemo(() => {
    const ids = new Set<string>();
    highlightedTrips.forEach((trip) => {
      trip.routeIds.forEach((id) => ids.add(id));
    });
    return ids;
  }, [highlightedTrips]);

  const routeEndpoints = useMemo(() => {
    if (!SHOW_ROUTE_ENDPOINTS) return [];

    return routes.flatMap((route, routeIndex) => {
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

      if (decodedPath.length === 0) return [];

      const routeKey = route.id || `route-${routeIndex}`;
      const start = decodedPath[0];
      const end = decodedPath[decodedPath.length - 1];

      const result: {
        key: string;
        position: google.maps.LatLngLiteral;
        color: string;
        label: string;
      }[] = [
        {
          key: `${routeKey}-start`,
          position: { lat: start.lat, lng: start.lng },
          color: "#2563eb", // niebieski - początek
          label: `Start (${routeKey}): ${formatCoordLabel(start)}`,
        },
      ];

      if (decodedPath.length > 1) {
        result.push({
          key: `${routeKey}-end`,
          position: { lat: end.lat, lng: end.lng },
          color: "#dc2626", // czerwony - koniec
          label: `Koniec (${routeKey}): ${formatCoordLabel(end)}`,
        });
      }

      return result;
    });
  }, [routes, geometryLib]);

  const highlightedRouteIdsRef = useRef<Set<string>>(highlightedRouteIds);
  highlightedRouteIdsRef.current = highlightedRouteIds;

  const highlightedStops = useMemo(() => {
    const byCoord = new Map<
      string,
      { name: string; lat: number; lng: number; color: string }
    >();

    highlightedTrips.forEach((trip) => {
      const matchedRoute = routes.find((r) => trip.routeIds.includes(r.id));
      const color = getItemColor(matchedRoute?.typ);

      trip.stops.forEach((stop) => {
        const key = `${stop.lat.toFixed(5)},${stop.lng.toFixed(5)}`;
        if (!byCoord.has(key)) {
          byCoord.set(key, { ...stop, color });
        }
      });
    });

    return Array.from(byCoord.values());
  }, [highlightedTrips, routes]);

  // Aktualizacja stylów polilinii przy zmianie podświetlonych podróży
  useEffect(() => {
    const hasHighlight = highlightedRouteIds.size > 0;

    polylinesRef.current.forEach(
      ({ polyline, routeKey, baseWeight, baseOpacity, baseZIndex }) => {
        if (!hasHighlight) {
          polyline.setOptions({
            strokeWeight: baseWeight,
            strokeOpacity: baseOpacity,
            zIndex: baseZIndex,
          });
          return;
        }

        const isHighlighted = highlightedRouteIds.has(routeKey);
        polyline.setOptions({
          strokeWeight: isHighlighted ? baseWeight + 3 : baseWeight - 1,
          strokeOpacity: isHighlighted ? 1 : 0.5,
          zIndex: isHighlighted ? 30 : 1,
        });
      },
    );
  }, [highlightedRouteIds]);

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
      onSelectRouteIdRef.current(null);
    });

    return () => {
      rightClickListener.remove();
      clickListener.remove();
    };
  }, [map, onAddDraftPoint]);

  // Rysowanie tras (Polyline)
  useEffect(() => {
    if (!map) return;

    const entries: PolylineEntry[] = [];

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
        if (highlightedRouteIdsRef.current.size > 0) return;

        polyline.setOptions({
          strokeWeight: baseWeight + 2.5,
          strokeOpacity: 1,
          zIndex: 25,
        });
      });

      const outListener = polyline.addListener("mouseout", () => {
        map.getDiv().style.cursor = "";
        if (highlightedRouteIdsRef.current.size > 0) return;

        polyline.setOptions({
          strokeWeight: baseWeight,
          strokeOpacity: baseOpacity,
          zIndex: baseZIndex,
        });
      });

      const clickListener = polyline.addListener("click", () => {
        // if (route.id) {
        //   navigator.clipboard?.writeText(route.id).catch(() => {});
        // }

        setSelectedRoute((prev) => {
          const isSame = prev?.id === routeKey;
          onSelectRouteIdRef.current(isSame ? null : routeKey);
          return isSame ? null : { id: routeKey, path: decodedPath };
        });
      });

      const rightClickListener = polyline.addListener(
        "rightclick",
        (e: google.maps.PolyMouseEvent) => {
          google.maps.event.trigger(map, "rightclick", e);
        },
      );

      (
        polyline as unknown as { _listeners: google.maps.MapsEventListener[] }
      )._listeners = [
        overListener,
        outListener,
        clickListener,
        rightClickListener,
      ];

      entries.push({
        routeKey,
        polyline,
        baseWeight,
        baseOpacity,
        baseZIndex,
        color,
      });
    });

    polylinesRef.current = entries;

    return () => {
      entries.forEach(({ polyline }) => {
        const listeners = (
          polyline as unknown as {
            _listeners?: google.maps.MapsEventListener[];
          }
        )._listeners;
        listeners?.forEach((l) => l.remove());
        polyline.setMap(null);
      });
      polylinesRef.current = [];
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
              className={`map-marker-label map-marker-label--scaled${
                isCurrentHovered ? " active" : ""
              }`}
              style={{ transform: `scale(${markerScale})` }}
            >
              <svg
                viewBox="-4 0 36 36"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                className={isDimmed ? "map-marker-svg--dimmed" : undefined}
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
          <div className="route-node-marker">
            <div className="route-node-marker__label route-node-marker__label--debug">
              {formatCoordLabel(point)}
            </div>
            <div className="route-node-marker__dot route-node-marker__dot--debug" />
          </div>
        </AdvancedMarker>
      ))}

      {/* Wszystkie punkty aktualnie klikniętej trasy */}
      {SHOW_SELECTED_ROUTE_COORDS &&
        selectedRoute?.path.map((point, pointIndex) => {
          if (point.d) return null;

          return (
            <AdvancedMarker
              key={`selected-route-${selectedRoute.id}-${pointIndex}-${point.lat}-${point.lng}`}
              position={{ lat: point.lat, lng: point.lng }}
              zIndex={95 + pointIndex}
            >
              <div className="route-node-marker">
                <div className="route-node-marker__label route-node-marker__label--selected">
                  {formatCoordLabel(point)}
                </div>
                <div className="route-node-marker__dot route-node-marker__dot--selected" />
              </div>
            </AdvancedMarker>
          );
        })}

      {/* Przystanki (start, przesiadki, cel) z podświetlonych podróży */}
      {highlightedStops.map((stop, index) => (
        <AdvancedMarker
          key={`trip-stop-${stop.name}-${stop.lat}-${stop.lng}-${index}`}
          position={{ lat: stop.lat, lng: stop.lng }}
          zIndex={150 + index}
        >
          <div className="route-node-marker">
            <div className="route-node-marker__label route-node-marker__label--stop">
              {stop.name}
            </div>
            <div
              className="route-node-marker__dot route-node-marker__dot--stop"
              style={{ backgroundColor: stop.color }}
            />
          </div>
        </AdvancedMarker>
      ))}

      {/* Początek (niebieski) i koniec (czerwony) każdej trasy */}
      {SHOW_ROUTE_ENDPOINTS &&
        routeEndpoints.map((endpoint, index) => (
          <AdvancedMarker
            key={endpoint.key}
            position={endpoint.position}
            zIndex={140 + index}
            title={endpoint.label}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: endpoint.color,
                border: "2px solid #ffffff",
                boxShadow: "0 1px 4px rgba(0, 0, 0, 0.4)",
              }}
            />
          </AdvancedMarker>
        ))}

      {/* Małe czarne kropki w miejscach klikniętych PPM */}
      {draftPath.map((point, index) => (
        <AdvancedMarker
          key={`draft-${point.lat}-${point.lng}-${index}`}
          position={point}
          zIndex={110 + index}
        >
          <div className="route-node-marker__dot--draft" />
        </AdvancedMarker>
      ))}
    </>
  );
}

export function RoutesMap({
  routes,
  points,
  trips = [],
  defaultCenter = { lat: 50.28, lng: 18.85 },
  defaultZoom = 4,
  camera,
  onCameraChange,
}: RoutesMapProps) {
  const [minZoom, setMinZoom] = useState<number>(() =>
    typeof window !== "undefined" ? getMinZoomForHeight(window.innerHeight) : 3,
  );
  const [draftPath, setDraftPath] = useState<google.maps.LatLngLiteral[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [selectedTripIndex, setSelectedTripIndex] = useState<number | null>(
    null,
  );

  // Wszystkie podróże przebiegające przez kliknięty odcinek
  const relatedTrips = useMemo(() => {
    if (!selectedRouteId) return [];
    return trips.filter((trip) => trip.routeIds.includes(selectedRouteId));
  }, [selectedRouteId, trips]);

  // Podróże faktycznie podświetlane na mapie (wszystkie powiązane lub jedna wybrana z listy)
  const highlightedTrips = useMemo(() => {
    if (selectedTripIndex !== null && relatedTrips[selectedTripIndex]) {
      return [relatedTrips[selectedTripIndex]];
    }
    return relatedTrips;
  }, [relatedTrips, selectedTripIndex]);

  // Reset wybranej podróży z listy przy zmianie/wyczyszczeniu klikniętego odcinka
  const handleSelectRouteId = (routeId: string | null) => {
    setSelectedRouteId(routeId);
    setSelectedTripIndex(null);
  };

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
      <div className="map-wrapper">
        <GoogleMap
          className="map-canvas"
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
          restriction={WORLD_MAP_RESTRICTION}
          mapId={MAP_ID}
          disableDefaultUI={true}
          gestureHandling="all"
        >
          <MapContent
            routes={routes}
            points={points}
            initialZoom={resolvedZoom}
            draftPath={draftPath}
            onAddDraftPoint={handleAddDraftPoint}
            highlightedTrips={highlightedTrips}
            onSelectRouteId={handleSelectRouteId}
          />
          <DraftRoutePanel
            draftPath={draftPath}
            onUndo={handleUndoDraftPoint}
            onClear={handleClearDraftPath}
          />
          <HighlightedTripsPanel
            trips={relatedTrips}
            selectedTripIndex={selectedTripIndex}
            onSelectTrip={(index) =>
              setSelectedTripIndex((prev) => (prev === index ? null : index))
            }
            onClear={() => handleSelectRouteId(null)}
          />
        </GoogleMap>
      </div>
    </APIProvider>
  );
}
