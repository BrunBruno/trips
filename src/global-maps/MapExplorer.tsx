import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import "./map-explorer.css";
import { accommodations, airports, citiesMap } from "./map-data";
import HistoryMap from "../history/map/HistoryMap";
import { allWordHeritageSites } from "./wordHeritageSites";
import type { Point, ViewType } from "../types";
import {
  RegionsMap,
  type BoundaryFeatureType,
  type RegionPoint,
} from "../history/map/RegionMap";
import { RoutesMap, type RoutePoint } from "../history/map/RoutesMap";
import { routesMap } from "./routes";

type LegendItem = {
  /** Wartość pola `typ`; `undefined` oznacza brak pola `typ` */
  typ?: Point["typ"];
  label: string;
  color: string;
};

type BaseMapItem = {
  id: string;
  label: string;
  description: string;
  icon: string;
  zoom?: number;
  scale?: number;
  count?: "d" | "n" | "l" | "b";
  legend?: LegendItem[];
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

type RouteMapItem = BaseMapItem & {
  mode: "routes";
  routes: RoutePoint[];
  center?: { lat: number; lng: number };
};

type MapItem = RegionMapItem | PointMapItem | RouteMapItem;

const MAP_VIEWS: MapItem[] = [
  // {
  //   id: "countries",
  //   mode: "regions",
  //   label: "Państwa",
  //   description: "Odwiedzone państwa i przejazdem",
  //   icon: "🌍",
  //   regions: countriesAreas,
  //   featureType: "COUNTRY",
  //   count: "l",
  //   legend: [
  //     { typ: "n", label: "Państwo zamieszkania", color: "#ff922b" },
  //     { typ: undefined, label: "Odwiedzone", color: "#fa5252" },
  //     { typ: "l", label: "Przelotem / przejazdem", color: "#4c6ef5" },
  //   ],
  // },
  {
    id: "routes",
    mode: "routes",
    label: "Drogi i trasy",
    description: "Przejechane linie kolejowe i drogi",
    icon: "🛤️",
    routes: routesMap,
    zoom: 1,
    legend: [
      { typ: undefined, label: "Samochód / taksówka", color: "#fa5252" },
      { typ: "l", label: "Kolej / pociąg / metro", color: "#4c6ef5" },
      { typ: "n", label: "Bus / autokar / tramwaj", color: "#ff922b" },
      { typ: "d", label: "Prom / statek / łódka", color: "#12b886" },
      { typ: "c", label: "Samolot", color: "#be4bdb" },
    ],
  },
  {
    id: "cities",
    mode: "points",
    label: "Miasta",
    description: "Odwiedzone miasta i miejscowości",
    icon: "🏢",
    points: citiesMap,
    legend: [
      { typ: "c", label: "Metropolia (1 000 000+)", color: "#be4bdb" },
      { typ: "l", label: "Duże miasto (100 000 – 999 999)", color: "#4c6ef5" },
      { typ: undefined, label: "Miasto (10 000 – 99 999)", color: "#fa5252" },
      { typ: "n", label: "Miejscowość / wieś (< 10 000)", color: "#ff922b" },
    ],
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
    legend: [
      { typ: "n", label: "Nocleg (znany obiekt)", color: "#ff922b" },
      { typ: undefined, label: "Nieznany nocleg", color: "#fa5252" },
    ],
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
    legend: [
      { typ: undefined, label: "Odwiedzone", color: "#fa5252" },
      { typ: "b", label: "Nieodwiedzone", color: "#7d2929" },
    ],
  },
];

type MapExplorerProps = {
  setView: Dispatch<SetStateAction<ViewType | null>>;
};

type FilterValue = "DEFAULT" | NonNullable<Point["typ"]>;

function toFilterValue(typ?: Point["typ"]): FilterValue {
  return typ ?? "DEFAULT";
}

function getAllFilterValues(mapItem: MapItem): FilterValue[] {
  if (!mapItem.legend) return [];
  return mapItem.legend.map((item) => toFilterValue(item.typ));
}

function getMapItems(mapItem: MapItem): { typ?: Point["typ"] }[] {
  if (mapItem.mode === "regions") return mapItem.regions;
  if (mapItem.mode === "routes") return mapItem.routes;
  return mapItem.points;
}

function formatMapCount(mapItem: MapItem): string {
  const items = getMapItems(mapItem);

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
  const [selectedTyps, setSelectedTyps] = useState<FilterValue[]>(() =>
    getAllFilterValues(MAP_VIEWS[0]),
  );

  const [cameraState, setCameraState] = useState<{
    center?: { lat: number; lng: number };
    zoom?: number;
  }>({});

  const activeMap =
    MAP_VIEWS.find((item) => item.id === activeMapId) ?? MAP_VIEWS[0];

  const allAvailableValues = useMemo(
    () => getAllFilterValues(activeMap),
    [activeMap],
  );

  const isAllSelected =
    allAvailableValues.length > 0 &&
    allAvailableValues.every((val) => selectedTyps.includes(val));

  const handleSelectMap = (id: string) => {
    setActiveMapId(id);
    const nextMap = MAP_VIEWS.find((item) => item.id === id);
    setSelectedTyps(nextMap ? getAllFilterValues(nextMap) : []);
  };

  const handleToggleAll = () => {
    if (isAllSelected) {
      setSelectedTyps([]);
    } else {
      setSelectedTyps(allAvailableValues);
    }
  };

  const handleToggleTyp = (value: FilterValue) => {
    setSelectedTyps((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  const activeItems = useMemo(() => getMapItems(activeMap), [activeMap]);

  const filteredPoints = useMemo(() => {
    if (activeMap.mode !== "points") return [];
    if (!activeMap.legend) return activeMap.points;

    return activeMap.points.filter((p) =>
      selectedTyps.includes(toFilterValue(p.typ)),
    );
  }, [activeMap, selectedTyps]);

  const filteredRegions = useMemo(() => {
    if (activeMap.mode !== "regions") return [];
    if (!activeMap.legend) return activeMap.regions;

    return activeMap.regions.filter((r) =>
      selectedTyps.includes(toFilterValue(r.typ)),
    );
  }, [activeMap, selectedTyps]);

  const filteredRoutes = useMemo(() => {
    if (activeMap.mode !== "routes") return [];
    if (!activeMap.legend) return activeMap.routes;

    return activeMap.routes.filter((r) =>
      selectedTyps.includes(toFilterValue(r.typ)),
    );
  }, [activeMap, selectedTyps]);

  const getCategoryCount = (typ?: Point["typ"]) => {
    if (!typ) return activeItems.filter((item) => !item.typ).length;
    return activeItems.filter((item) => item.typ === typ).length;
  };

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
                onClick={() => handleSelectMap(mapItem.id)}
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

        {/* LEGENDA I FILTROWANIE CHECKBOXAMI */}
        {activeMap.legend && (
          <div className="map-explorer-legend">
            <h3 className="map-explorer-legend-title">Legenda</h3>
            <div
              className="map-explorer-legend-list"
              role="group"
              aria-label="Filtruj elementy na mapie"
            >
              <label
                className={`map-explorer-legend-item ${
                  isAllSelected ? "map-explorer-legend-item--active" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleToggleAll}
                />
                <span className="map-explorer-legend-dot map-explorer-legend-dot--all" />
                <span className="map-explorer-legend-label">Wszystkie</span>
                <span className="map-explorer-legend-count">
                  {activeItems.length}
                </span>
              </label>

              {activeMap.legend.map((item) => {
                const value = toFilterValue(item.typ);
                const isChecked = selectedTyps.includes(value);
                return (
                  <label
                    key={value}
                    className={`map-explorer-legend-item ${
                      isChecked ? "map-explorer-legend-item--active" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleTyp(value)}
                    />
                    <span
                      className="map-explorer-legend-dot"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="map-explorer-legend-label">
                      {item.label}
                    </span>
                    <span className="map-explorer-legend-count">
                      {getCategoryCount(item.typ)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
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
              key={activeMap.id}
              regions={filteredRegions}
              featureType={activeMap.featureType}
              camera={cameraState}
              onCameraChange={setCameraState}
            />
          ) : activeMap.mode === "routes" ? (
            <RoutesMap
              key={activeMap.id}
              routes={filteredRoutes}
              defaultCenter={activeMap.center}
              defaultZoom={activeMap.zoom}
              camera={cameraState}
              onCameraChange={setCameraState}
            />
          ) : (
            <HistoryMap
              key={activeMap.id}
              gestureHandling={true}
              camera={cameraState}
              onCameraChange={setCameraState}
              position={{
                points: filteredPoints,
                zoom: activeMap.zoom ? activeMap.zoom : 1,
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
}
