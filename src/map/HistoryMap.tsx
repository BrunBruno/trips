import { useEffect, useRef, useState } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
} from "@vis.gl/react-google-maps";
import type { Position } from "../types";
import type { HistoryMapProps } from "./map-types";
import {
  WORLD_MAP_RESTRICTION,
  computePointsCenter,
  getItemColor,
  getMarkerInnerColor,
  getMarkerScale,
  getMinZoomForHeight,
} from "./map-helpers";
import "./map-styles.css";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";

function MapController({
  position,
  hoveredMarker,
  isFromPhoto,
  onZoomChange,
}: {
  position: Position;
  hoveredMarker: number | null;
  isFromPhoto?: boolean;
  onZoomChange?: (zoom: number) => void;
}) {
  const map = useMap();
  const wasFromPhotoRef = useRef<boolean>(false);

  // Nasłuchiwanie zmian przybliżenia (zoom_changed)
  useEffect(() => {
    if (!map || !onZoomChange) return;

    const initialZoom = map.getZoom();
    if (initialZoom !== undefined) {
      onZoomChange(initialZoom);
    }

    const listener = map.addListener("zoom_changed", () => {
      const z = map.getZoom();
      if (z !== undefined) {
        onZoomChange(z);
      }
    });

    return () => {
      listener.remove();
    };
  }, [map, onZoomChange]);

  useEffect(() => {
    if (!map || !isFromPhoto) return;

    if (hoveredMarker !== null && position.points[hoveredMarker]) {
      const targetPoint = position.points[hoveredMarker];

      map.panTo({ lat: targetPoint.lat, lng: targetPoint.lng });

      if (!wasFromPhotoRef.current) {
        map.setZoom(position.zoom + 1);
      }

      wasFromPhotoRef.current = true;
    } else if (hoveredMarker === null && wasFromPhotoRef.current) {
      const defaultCenter = computePointsCenter(position.points);

      map.panTo(defaultCenter);
      map.setZoom(position.zoom);

      wasFromPhotoRef.current = false;
    }
  }, [map, hoveredMarker, isFromPhoto, position]);

  return null;
}

function HistoryMap({
  position,
  hoveredMarker,
  isFromPhoto,
  setHoveredMarker,
  gestureHandling,
  camera,
  onCameraChange,
}: HistoryMapProps) {
  const [minZoom, setMinZoom] = useState<number>(() =>
    typeof window !== "undefined" ? getMinZoomForHeight(window.innerHeight) : 3,
  );

  const baseZoom = camera?.zoom ?? position.zoom;
  const initialZoom = gestureHandling ? Math.max(baseZoom, minZoom) : baseZoom;

  const [currentZoom, setCurrentZoom] = useState<number>(initialZoom);
  const [localHoveredMarker, setLocalHoveredMarker] = useState<number | null>(
    null,
  );

  // Aktualizacja minZoom przy zmianie rozmiaru okna (np. F11 / resize)
  useEffect(() => {
    if (!gestureHandling) return;

    const handleResize = () => {
      setMinZoom(getMinZoomForHeight(window.innerHeight));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [gestureHandling]);

  // Jeśli użytkownik ma już ustawioną kamerę, nie ukrywamy mapy nawet po odfiltrowaniu wszystkich punktów z legendy
  if (!position.points.length && !camera?.center) return null;

  const computedCenter = computePointsCenter(position.points);
  const resolvedCenter = camera?.center ?? computedCenter;

  const markerScale = gestureHandling ? getMarkerScale(currentZoom) : 1;
  const activeHoveredIndex = gestureHandling
    ? localHoveredMarker
    : (hoveredMarker ?? null);

  return (
    <APIProvider apiKey={API_KEY}>
      <GoogleMap
        defaultCenter={resolvedCenter}
        defaultZoom={initialZoom}
        minZoom={gestureHandling ? minZoom : undefined}
        onCameraChanged={
          gestureHandling && onCameraChange
            ? (ev) => {
                onCameraChange({
                  center: ev.detail.center,
                  zoom: ev.detail.zoom,
                });
              }
            : undefined
        }
        restriction={gestureHandling ? WORLD_MAP_RESTRICTION : undefined}
        gestureHandling={gestureHandling ? "all" : "none"}
        disableDefaultUI={true}
        className="history-map map-canvas"
        mapId={MAP_ID}
      >
        <MapController
          position={position}
          hoveredMarker={gestureHandling ? null : (hoveredMarker ?? null)}
          isFromPhoto={isFromPhoto}
          onZoomChange={gestureHandling ? setCurrentZoom : undefined}
        />

        {position.points.map((point, index) => {
          const isCurrentHovered = activeHoveredIndex === index;

          return (
            <AdvancedMarker
              key={`${point.cap}-${index}`}
              position={{ lat: point.lat, lng: point.lng }}
              zIndex={isCurrentHovered ? 1000 : index}
              onMouseEnter={() => {
                if (gestureHandling) {
                  setLocalHoveredMarker(index);
                } else if (setHoveredMarker !== undefined) {
                  setHoveredMarker(index);
                }
              }}
              onMouseLeave={() => {
                if (gestureHandling) {
                  setLocalHoveredMarker(null);
                } else if (setHoveredMarker !== undefined) {
                  setHoveredMarker(null);
                }
              }}
            >
              <div
                className={`map-marker-label${
                  isCurrentHovered ? " active" : ""
                }${point.typ === "x" ? " map-marker-label--hidden" : ""}${
                  gestureHandling ? " map-marker-label--scaled" : ""
                }`}
                style={
                  gestureHandling
                    ? { transform: `scale(${markerScale})` }
                    : undefined
                }
              >
                <svg
                  viewBox="-4 0 36 36"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  className={
                    point.typ === "b" ? "map-marker-svg--dimmed" : undefined
                  }
                >
                  <g stroke="none" fill="none">
                    <g
                      id="Vivid-Icons"
                      transform="translate(-125.000000, -643.000000)"
                    >
                      <g
                        id="Icons"
                        transform="translate(37.000000, 169.000000)"
                      >
                        <g
                          id="map-marker"
                          transform="translate(78.000000, 468.000000)"
                        >
                          <g transform="translate(10.000000, 6.000000)">
                            <path
                              d="M14,0 C21.732,0 28,5.641 28,12.6 C28,23.963 14,36 14,36 C14,36 0,24.064 0,12.6 C0,5.641 6.268,0 14,0 Z"
                              fill={getItemColor(point.typ)}
                            ></path>
                            <circle
                              fill={getMarkerInnerColor(point.typ)}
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
                <span>{point.cap}</span>
              </div>
            </AdvancedMarker>
          );
        })}
      </GoogleMap>
    </APIProvider>
  );
}

export default HistoryMap;
