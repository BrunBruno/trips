import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import "./map-explorer.css";
import { accommodations, airports, citiesMap } from "./map-data/map-data";
import { allWordHeritageSites } from "./map-data/wordHeritageSites";
import type { Point, ViewType } from "../types";
import { routesMap } from "./routes/routes";
import type { RoutePoint, MapPoint } from "../map/map-types";
import { trips } from "./routes/trips";
import { RoutesMap } from "../map/RoutesMap";

type LegendItem = {
  /** Wartość pola `typ`; `undefined` oznacza brak pola `typ` */
  typ?: Point["typ"];
  label: string;
  color: string;
  innerColor?: string;
  dimmed?: boolean;
};

type PointStyleConfig = {
  defaultColor: string;
  defaultInnerColor: string;
  defaultDimmed?: boolean;
};

type BaseMapItem = {
  id: string;
  label: string;
  description: string;
  icon: string;
  count?: "d" | "n" | "l" | "b";
  legend?: LegendItem[];
};

type PointMapItem = BaseMapItem & {
  mode: "points";
  points: Point[];
  pointStyle: PointStyleConfig;
};

type RouteMapItem = BaseMapItem & {
  mode: "routes";
  routes: RoutePoint[];
};

type MapLayerItem = PointMapItem | RouteMapItem;

const MAP_VIEWS: MapLayerItem[] = [
  {
    id: "routes",
    mode: "routes",
    label: "Drogi i trasy",
    description: "Przejechane linie kolejowe i drogi",
    icon: "🛤️",
    routes: routesMap,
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
    pointStyle: {
      defaultColor: "#ff8787",
      defaultInnerColor: "#ff6b6b",
    },
    legend: [
      {
        typ: "c",
        label: "Metropolia (1 000 000+)",
        color: "#e03131",
        innerColor: "#c92a2a",
      },
      {
        typ: "l",
        label: "Duże miasto (100 000 – 999 999)",
        color: "#fa5252",
        innerColor: "#f03e3e",
      },
      {
        typ: undefined,
        label: "Miasto (10 000 – 99 999)",
        color: "#ff8787",
        innerColor: "#ff6b6b",
      },
      {
        typ: "n",
        label: "Miejscowość / wieś (< 10 000)",
        color: "#ffc9c9",
        innerColor: "#ffa8a8",
      },
    ],
  },
  {
    id: "airports",
    mode: "points",
    label: "Lotniska",
    description: "Odwiedzone porty lotnicze i przesiadki",
    icon: "✈️",
    points: airports,
    pointStyle: {
      defaultColor: "#4c6ef5",
      defaultInnerColor: "#364fc7",
    },
  },
  {
    id: "accommodations",
    mode: "points",
    label: "Noclegi",
    description: "Hotele, apartamenty, domki letniskowe",
    icon: "🏨",
    points: accommodations,
    pointStyle: {
      defaultColor: "#ff922b",
      defaultInnerColor: "#e8590c",
    },
    legend: [
      {
        typ: "n",
        label: "Nocleg (znany obiekt)",
        color: "#ff922b",
        innerColor: "#e8590c",
      },
      {
        typ: undefined,
        label: "Nieznany nocleg",
        color: "#ff922b",
        innerColor: "#e8590c",
        dimmed: true,
      },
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
    pointStyle: {
      defaultColor: "#be4bdb",
      defaultInnerColor: "#862e9c",
    },
    legend: [
      {
        typ: undefined,
        label: "Odwiedzone",
        color: "#be4bdb",
        innerColor: "#862e9c",
      },
      {
        typ: "b",
        label: "Nieodwiedzone",
        color: "#be4bdb",
        innerColor: "#862e9c",
        dimmed: true,
      },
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

function getAllFilterValues(layer: MapLayerItem): FilterValue[] {
  if (!layer.legend) return [];
  return layer.legend.map((item) => toFilterValue(item.typ));
}

function getLayerItems(layer: MapLayerItem): { typ?: Point["typ"] }[] {
  return layer.mode === "routes" ? layer.routes : layer.points;
}

function formatLayerCount(layer: MapLayerItem): string {
  const items = getLayerItems(layer);

  if (layer.count === "b") {
    return ` (${items.filter((p) => p.typ !== "b").length}/${items.length})`;
  }
  if (layer.count === "l") {
    return ` (${items.filter((p) => p.typ !== "l").length}/${items.filter((p) => p.typ === "l").length})`;
  }
  return ` (${items.length})`;
}

function resolvePointVisuals(point: Point, layer: PointMapItem): MapPoint {
  const legendMatch = layer.legend?.find((item) => item.typ === point.typ);

  return {
    ...point,
    color: legendMatch?.color ?? layer.pointStyle.defaultColor,
    innerColor: legendMatch?.innerColor ?? layer.pointStyle.defaultInnerColor,
    dimmed: legendMatch?.dimmed ?? layer.pointStyle.defaultDimmed ?? false,
  };
}

export default function MapExplorer({ setView }: MapExplorerProps) {
  const [activeLayerIds, setActiveLayerIds] = useState<string[]>([
    MAP_VIEWS[0].id,
  ]);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [activeLegendIndex, setActiveLegendIndex] = useState<number>(0);

  const [selectedTypsByLayer, setSelectedTypsByLayer] = useState<
    Record<string, FilterValue[]>
  >(() =>
    Object.fromEntries(
      MAP_VIEWS.map((layer) => [layer.id, getAllFilterValues(layer)]),
    ),
  );

  const handleToggleLayer = (layerId: string) => {
    setActiveLayerIds((prev) => {
      const isAlreadyActive = prev.includes(layerId);
      if (isAlreadyActive) {
        return prev.filter((id) => id !== layerId);
      }

      const targetLayer = MAP_VIEWS.find((l) => l.id === layerId);
      if (targetLayer?.legend) {
        const currentSelected = selectedTypsByLayer[layerId] ?? [];
        if (currentSelected.length === 0) {
          setSelectedTypsByLayer((prevFilters) => ({
            ...prevFilters,
            [layerId]: getAllFilterValues(targetLayer),
          }));
        }
      }

      return [...prev, layerId];
    });
  };

  const handleToggleLayerAllTyps = (layer: MapLayerItem) => {
    const allValues = getAllFilterValues(layer);
    const currentValues = selectedTypsByLayer[layer.id] ?? [];
    const isAllSelected =
      allValues.length > 0 &&
      allValues.every((val) => currentValues.includes(val));

    setSelectedTypsByLayer((prev) => ({
      ...prev,
      [layer.id]: isAllSelected ? [] : allValues,
    }));
  };

  const handleToggleLayerTyp = (layerId: string, value: FilterValue) => {
    setSelectedTypsByLayer((prev) => {
      const current = prev[layerId] ?? [];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];

      return {
        ...prev,
        [layerId]: next,
      };
    });
  };

  const activeLayers = useMemo(
    () => MAP_VIEWS.filter((layer) => activeLayerIds.includes(layer.id)),
    [activeLayerIds],
  );

  const activeLayersWithLegend = useMemo(
    () => activeLayers.filter((layer) => Boolean(layer.legend)),
    [activeLayers],
  );

  const safeLegendIndex =
    activeLayersWithLegend.length > 0
      ? Math.min(activeLegendIndex, activeLayersWithLegend.length - 1)
      : 0;

  const currentLegendLayer = activeLayersWithLegend[safeLegendIndex];

  const handlePrevLegend = () => {
    setActiveLegendIndex((prev) =>
      prev <= 0 ? activeLayersWithLegend.length - 1 : prev - 1,
    );
  };

  const handleNextLegend = () => {
    setActiveLegendIndex((prev) =>
      prev >= activeLayersWithLegend.length - 1 ? 0 : prev + 1,
    );
  };

  const visibleRoutes = useMemo(() => {
    return activeLayers.flatMap((layer) => {
      if (layer.mode !== "routes") return [];
      if (!layer.legend) return layer.routes;
      const allowed = selectedTypsByLayer[layer.id] ?? [];
      return layer.routes.filter((r) => allowed.includes(toFilterValue(r.typ)));
    });
  }, [activeLayers, selectedTypsByLayer]);

  const visiblePoints = useMemo(() => {
    return activeLayers.flatMap((layer) => {
      if (layer.mode !== "points") return [];

      const filtered = layer.legend
        ? layer.points.filter((p) =>
            (selectedTypsByLayer[layer.id] ?? []).includes(
              toFilterValue(p.typ),
            ),
          )
        : layer.points;

      return filtered.map((point) => resolvePointVisuals(point, layer));
    });
  }, [activeLayers, selectedTypsByLayer]);

  return (
    <div className="map-explorer">
      <aside
        className={`map-explorer-sidebar ${
          isSidebarOpen ? "" : "map-explorer-sidebar--collapsed"
        }`}
        aria-label="Wybór warstw mapy"
      >
        <div className="map-explorer-header">
          <div>
            <h2 className="map-explorer-title">Eksplorator map</h2>
            <p className="map-explorer-subtitle">Wybierz warstwy elementów</p>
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

        {/* LISTA ZBIORÓW ELEMENTÓW DO ZAZNACZENIA */}
        <nav
          className="map-explorer-nav"
          aria-label="Zbiory elementów na mapie"
        >
          {MAP_VIEWS.map((layer) => {
            const isChecked = activeLayerIds.includes(layer.id);
            return (
              <label
                key={layer.id}
                className={`map-explorer-option ${
                  isChecked ? "map-explorer-option--active" : ""
                }`}
                style={{ cursor: "pointer" }}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleToggleLayer(layer.id)}
                />
                <span className="map-explorer-option-icon">{layer.icon}</span>
                <span className="map-explorer-option-text">
                  <span className="map-explorer-option-label">
                    {layer.label}
                    {formatLayerCount(layer)}
                  </span>
                  <span className="map-explorer-option-desc">
                    {layer.description}
                  </span>
                </span>
              </label>
            );
          })}
        </nav>

        {/* LEGENDA JAKO PRZESUWANE OKNO ZE STRZAŁKAMI */}
        {currentLegendLayer &&
          (() => {
            const layer = currentLegendLayer;
            const layerItems = getLayerItems(layer);
            const allValues = getAllFilterValues(layer);
            const selectedValues = selectedTypsByLayer[layer.id] ?? [];
            const isAllSelected =
              allValues.length > 0 &&
              allValues.every((val) => selectedValues.includes(val));

            const getCategoryCount = (typ?: Point["typ"]) => {
              if (!typ) return layerItems.filter((item) => !item.typ).length;
              return layerItems.filter((item) => item.typ === typ).length;
            };

            return (
              <div className="map-explorer-legend">
                <div className="map-explorer-legend-header">
                  <h3 className="map-explorer-legend-title">
                    Legenda
                    {activeLayersWithLegend.length > 1 && (
                      <span className="map-explorer-legend-pager">
                        {" "}
                        ({safeLegendIndex + 1}/{activeLayersWithLegend.length})
                      </span>
                    )}
                  </h3>

                  {activeLayersWithLegend.length > 1 && (
                    <div className="map-explorer-legend-nav">
                      <button
                        type="button"
                        className="map-explorer-legend-arrow"
                        onClick={handlePrevLegend}
                        title="Poprzednia legenda"
                        aria-label="Poprzednia legenda"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        className="map-explorer-legend-arrow"
                        onClick={handleNextLegend}
                        title="Następna legenda"
                        aria-label="Następna legenda"
                      >
                        ›
                      </button>
                    </div>
                  )}
                </div>

                <div className="map-explorer-legend-group">
                  <div className="map-explorer-legend-group-header">
                    <span>{layer.icon}</span>
                    <span>{layer.label}</span>
                  </div>

                  <div
                    className="map-explorer-legend-list"
                    role="group"
                    aria-label={`Filtruj: ${layer.label}`}
                  >
                    <label
                      className={`map-explorer-legend-item ${
                        isAllSelected ? "map-explorer-legend-item--active" : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={() => handleToggleLayerAllTyps(layer)}
                      />
                      <span className="map-explorer-legend-dot map-explorer-legend-dot--all" />
                      <span className="map-explorer-legend-label">
                        Wszystkie
                      </span>
                      <span className="map-explorer-legend-count">
                        {layerItems.length}
                      </span>
                    </label>

                    {layer.legend!.map((item) => {
                      const value = toFilterValue(item.typ);
                      const isChecked = selectedValues.includes(value);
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
                            onChange={() =>
                              handleToggleLayerTyp(layer.id, value)
                            }
                          />
                          <span
                            className="map-explorer-legend-dot"
                            style={{
                              backgroundColor: item.color,
                              ...(item.dimmed
                                ? { filter: "brightness(50%)" }
                                : {}),
                            }}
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
              </div>
            );
          })()}
      </aside>

      {/* PRZYCISK OTWARCIA PANELU PO ZWINIĘCIU */}
      {!isSidebarOpen && (
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          className="map-explorer-expand-btn"
          title="Rozwiń listę warstw"
        >
          <span>☰</span>
          <span>Warstwy ({activeLayers.length})</span>
        </button>
      )}

      <main className="map-explorer-canvas">
        <div style={{ width: "100%", height: "100%" }}>
          <RoutesMap
            routes={visibleRoutes}
            points={visiblePoints}
            trips={trips}
          />
        </div>
      </main>
    </div>
  );
}
