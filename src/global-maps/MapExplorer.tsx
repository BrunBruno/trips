import { useState, type Dispatch, type SetStateAction } from "react";
import "./map-explorer.css";
import {
  accommodations,
  airports,
  citiesAreas,
  citiesMap,
  countriesAreas,
} from "./map-data";
import HistoryMap from "../history/map/HistoryMap";
import { allWordHeritageSites } from "./wordHeritageSites";
import type { Point, ViewType } from "../types";
import {
  RegionsMap,
  type BoundaryFeatureType,
  type RegionPoint,
} from "../history/map/RegionMap";

type BaseMapItem = {
  id: string;
  label: string;
  description: string;
  icon: string;
  zoom?: number;
  scale?: number;
  count?: "d" | "n" | "l" | "b";
};

type RegionMapItem = BaseMapItem & {
  mode: "regions";
  regions: RegionPoint[];
  featureType: BoundaryFeatureType;
};

type PointMapItem = BaseMapItem & {
  mode: "points";
  points: Point[];
};

type MapItem = RegionMapItem | PointMapItem;

const MAP_VIEWS: MapItem[] = [
  {
    id: "countries",
    mode: "regions",
    label: "Państwa",
    description: "Odwiedzone państwa i przejazdem",
    icon: "🌍",
    regions: countriesAreas,
    featureType: "COUNTRY",
    count: "l",
  },
  {
    id: "cities-a",
    mode: "regions",
    label: "Miasta",
    description: "",
    icon: "🏢",
    regions: citiesAreas,
    featureType: "ADMINISTRATIVE_AREA_LEVEL_1",
    count: "l",
  },
  {
    id: "cities",
    mode: "points",
    label: "Miasta",
    description: "Odwiedzone miasta i miejscowości",
    icon: "🏢",
    points: citiesMap,
  },
  {
    id: "airports",
    mode: "points",
    label: "Lotniska",
    description: "Odwiedzone porty lotnicze i przesiadki",
    icon: "✈️",
    points: airports,
  },
  {
    id: "accommodations",
    mode: "points",
    label: "Noclegi",
    description: "Hotele, apartamenty, domki letniskowe",
    icon: "🏨",
    points: accommodations,
  },
  {
    id: "world-heritage-sites",
    mode: "points",
    label: "World Heritage Sites",
    description: "Obiekty dziedzictwa światowego UNESCO",
    icon: "🏛️",
    points: allWordHeritageSites,
    count: "b",
    scale: 0.2,
  },
];

type MapExplorerProps = {
  setView: Dispatch<SetStateAction<ViewType | null>>;
};

function formatMapCount(mapItem: MapItem): string {
  const items = mapItem.mode === "regions" ? mapItem.regions : mapItem.points;

  if (mapItem.count === "b") {
    return ` (${items.filter((p) => p.typ !== "b").length}/${items.length})`;
  }
  if (mapItem.count === "l") {
    return ` (${items.filter((p) => p.typ !== "l").length}/${items.filter((p) => p.typ === "l").length})`;
  }
  return ` (${items.length})`;
}

export default function MapExplorer({ setView }: MapExplorerProps) {
  const [activeMapId, setActiveMapId] = useState<string>(MAP_VIEWS[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  const activeMap =
    MAP_VIEWS.find((item) => item.id === activeMapId) ?? MAP_VIEWS[0];

  return (
    <div className="map-explorer">
      <aside
        className={`map-explorer-sidebar ${
          isSidebarOpen ? "" : "map-explorer-sidebar--collapsed"
        }`}
        aria-label="Wybór warstwy mapy"
      >
        <div className="map-explorer-header">
          <div>
            <h2 className="map-explorer-title">Eksplorator map</h2>
            <p className="map-explorer-subtitle">Wybierz kategorię punktów</p>
          </div>
          <div className="map-explorer-btns">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="map-explorer-collapse-btn"
              title="Zwiń panel"
            >
              ⮜
            </button>
            <button
              type="button"
              onClick={() => setView(null)}
              className="map-explorer-collapse-btn"
              title="Zamknij okno"
            >
              ✕
            </button>
          </div>
        </div>

        <nav className="map-explorer-nav">
          {MAP_VIEWS.map((mapItem) => {
            const isActive = mapItem.id === activeMap.id;
            return (
              <button
                key={mapItem.id}
                type="button"
                onClick={() => setActiveMapId(mapItem.id)}
                className={`map-explorer-option ${
                  isActive ? "map-explorer-option--active" : ""
                }`}
              >
                <span className="map-explorer-option-icon">{mapItem.icon}</span>
                <span className="map-explorer-option-text">
                  <span className="map-explorer-option-label">
                    {mapItem.label}
                    {formatMapCount(mapItem)}
                  </span>
                  <span className="map-explorer-option-desc">
                    {mapItem.description}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* PRZYCISK OTWARCIA PANELU PO ZWINIĘCIU */}
      {!isSidebarOpen && (
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          className="map-explorer-expand-btn"
          title="Rozwiń listę map"
        >
          <span>☰</span>
          <span>
            {activeMap.icon} {activeMap.label}
          </span>
        </button>
      )}

      <main className="map-explorer-canvas">
        <div style={{ width: "100%", height: "100%" }}>
          {activeMap.mode === "regions" ? (
            <RegionsMap
              regions={activeMap.regions}
              featureType={activeMap.featureType}
            />
          ) : (
            <HistoryMap
              gestureHandling={true}
              position={{
                points: activeMap.points,
                zoom: activeMap.zoom ? activeMap.zoom : 1,
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
}
