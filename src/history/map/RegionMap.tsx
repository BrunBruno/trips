/// <reference types="@types/google.maps" />
import { useEffect, useRef, useState } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  useMap,
} from "@vis.gl/react-google-maps";
import type { SharedMapCameraProps } from "../../types";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID;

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

type RegionsMapProps = SharedMapCameraProps & {
  regions: RegionPoint[];
  featureType?: BoundaryFeatureType;
  defaultCenter?: { lat: number; lng: number };
  defaultZoom?: number;
};

// Wylicza minimalny zoom, przy którym wysokość mapy świata >= wysokości kontenera
function getMinZoomForHeight(heightPx: number): number {
  const minZoom = Math.ceil(Math.log2(heightPx / 256));
  return Math.max(2, minZoom);
}

function BoundaryLayer({
  regions,
  featureType = "COUNTRY",
}: {
  regions: RegionPoint[];
  featureType?: BoundaryFeatureType;
}) {
  const map = useMap();
  const hoveredPlaceIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!map) return;

    const featureLayer = map.getFeatureLayer(
      featureType as google.maps.FeatureType,
    );

    if (!featureLayer.isAvailable) {
      console.warn(
        "Warstwa granic nie jest włączona dla tego MAP_ID w Google Cloud Console.",
      );
      return;
    }

    const regionMap = new Map(regions.map((r) => [r.placeId, r]));

    const applyStyle = () => {
      featureLayer.style = (
        options: google.maps.FeatureStyleFunctionOptions,
      ) => {
        const placeFeature = options.feature as google.maps.PlaceFeature;
        const region = regionMap.get(placeFeature.placeId);

        if (!region) return null;

        const isHovered = hoveredPlaceIdRef.current === placeFeature.placeId;

        const baseColor =
          region.typ === "d"
            ? "#12b886"
            : region.typ === "n"
              ? "#ff922b"
              : region.typ === "l"
                ? "#4c6ef5"
                : "#fa5252";

        return {
          fillColor: baseColor,
          fillOpacity: isHovered ? 0.65 : 0.35,
          strokeColor: baseColor,
          strokeWeight: isHovered ? 2.5 : 1.5,
          strokeOpacity: 0.9,
        };
      };
    };

    applyStyle();

    const moveListener = featureLayer.addListener(
      "mousemove",
      (event: google.maps.FeatureMouseEvent) => {
        const feature = event.features[0] as google.maps.PlaceFeature;
        const nextHoveredId =
          feature && regionMap.has(feature.placeId) ? feature.placeId : null;

        if (hoveredPlaceIdRef.current !== nextHoveredId) {
          hoveredPlaceIdRef.current = nextHoveredId;
          map.getDiv().style.cursor = nextHoveredId ? "pointer" : "";
          applyStyle();
        }
      },
    );

    const outListener = featureLayer.addListener("mouseout", () => {
      if (hoveredPlaceIdRef.current !== null) {
        hoveredPlaceIdRef.current = null;
        map.getDiv().style.cursor = "";
        applyStyle();
      }
    });

    return () => {
      featureLayer.style = null;
      moveListener.remove();
      outListener.remove();
    };
  }, [map, regions, featureType]);

  return null;
}

export function RegionsMap({
  regions,
  featureType = "COUNTRY",
  defaultCenter = { lat: 25.0, lng: 15.0 },
  defaultZoom = 1,
  camera,
  onCameraChange,
}: RegionsMapProps) {
  const [minZoom, setMinZoom] = useState<number>(() =>
    typeof window !== "undefined" ? getMinZoomForHeight(window.innerHeight) : 3,
  );

  const resolvedCenter = camera?.center ?? defaultCenter;
  const initialZoom = Math.max(camera?.zoom ?? defaultZoom, minZoom);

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
        defaultCenter={resolvedCenter}
        defaultZoom={initialZoom}
        minZoom={minZoom}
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
        <BoundaryLayer regions={regions} featureType={featureType} />
      </GoogleMap>
    </APIProvider>
  );
}
