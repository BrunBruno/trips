/// <reference types="@types/google.maps" />
import { useEffect, useState } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID;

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
};

function getMinZoomForHeight(heightPx: number): number {
  const minZoom = Math.ceil(Math.log2(heightPx / 256));
  return Math.max(2, minZoom);
}

function getRouteColor(typ?: RoutePoint["typ"]): string {
  if (typ === "d") return "#12b886"; // np. szlak pieszy / rower
  if (typ === "n") return "#ff922b"; // np. droga / samochód
  if (typ === "l") return "#4c6ef5"; // np. kolej / pociąg
  if (typ === "c") return "#be4bdb";
  return "#fa5252";
}

function RoutesLayer({ routes }: { routes: RoutePoint[] }) {
  const map = useMap();
  const geometryLib = useMapsLibrary("geometry");

  useEffect(() => {
    if (!map) return;

    const polylines: google.maps.Polyline[] = [];

    routes.forEach((route) => {
      let decodedPath: google.maps.LatLngLiteral[] | google.maps.LatLng[] = [];

      if (route.path && route.path.length > 0) {
        decodedPath = route.path;
      } else if (route.encodedPolyline && geometryLib) {
        decodedPath = geometryLib.encoding.decodePath(route.encodedPolyline);
      }

      if (decodedPath.length === 0) return;

      const color = getRouteColor(route.typ);
      const baseWeight = 3.5;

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

  return null;
}

export function RoutesMap({
  routes,
  defaultCenter = { lat: 50.28, lng: 18.85 },
  defaultZoom = 10,
}: RoutesMapProps) {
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
        <RoutesLayer routes={routes} />
      </GoogleMap>
    </APIProvider>
  );
}
