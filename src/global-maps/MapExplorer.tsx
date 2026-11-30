import { useState } from "react";
import "./map-explorer.css";
import { accommodations, accommodationsPL, airports } from "./map-data";
import HistoryMap from "../history/map/HistoryMap";
import { allWordHeritageSites } from "./wordHeritageSites";
import type { Point } from "../types";

interface MapItem {
  id: string;
  label: string;
  description: string;
  icon: string;
  points: Point[];
  zoom?: number;
  count?: true;
}

const MAP_VIEWS: MapItem[] = [
  {
    id: "airports",
    label: "Lotniska",
    description: "Odwiedzone porty lotnicze i przesiadki",
    icon: "✈️",
    points: airports,
  },
  {
    id: "accommodations",
    label: "Noclegi",
    description: "Hotele, apartamenty itp. Świat",
    icon: "🏨",
    points: accommodations,
  },
  // {
  //   id: "whs",
  //   label: "World Heritage Sites",
  //   description: "Obiekty dziedzictwa światowego UNESCO",
  //   icon: "🏛️",
  //   points: wordHeritageSites,
  // },
  {
    id: "attractionsPL",
    label: "Noclegi PL",
    description: "Hotele, apartamenty itp. Polska",
    icon: "🏨",
    points: accommodationsPL,
    zoom: 6,
  },
  {
    id: "whs",
    label: "World Heritage Sites",
    description: "Obiekty dziedzictwa światowego UNESCO",
    icon: "🏛️",
    points: allWordHeritageSites,
    count: true,
  },
];

export default function MapExplorer() {
  const [activeMapId, setActiveMapId] = useState<string>(MAP_VIEWS[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  const activeMap =
    MAP_VIEWS.find((item) => item.id === activeMapId) ?? MAP_VIEWS[0];

  return (
    <div className="map-explorer">
      {/* PŁYWAJĄCY PANEL BOCZNY PO LEWEJ (STYL GOOGLE MAPS) */}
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
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="map-explorer-collapse-btn"
            title="Zwiń panel"
          >
            ✕
          </button>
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
                    {mapItem.count
                      ? ` (${mapItem.points.filter((p) => p.typ === "d").length}/${mapItem.points.length})`
                      : ` (${mapItem.points.length})`}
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
          <HistoryMap
            gestureHandling={true}
            position={{
              points: activeMap.points,
              zoom: activeMap.zoom ? activeMap.zoom : 1,
            }}
          />
        </div>
      </main>
    </div>
  );
}
