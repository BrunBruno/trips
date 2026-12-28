import React, { useEffect, useMemo, useRef, useState } from "react";
import rawCsv from "../../scripts/data/risks/normalized_risk.csv?raw";
import type {
  MonthCode,
  StayOption,
  TravelOption,
  VaccineCode,
  VisaType,
} from "../types";
import {
  ALL_MONTHS,
  DANGER_CONFIG,
  DEFAULT_TRIP_DAYS,
  getDailyPriceBadge,
  getDailyPriceLevel,
  getFlagUrl,
  getMonthIndex,
  getRiskBadge,
  getRiskLevel,
  getSeasonStyle,
  ISO3_TO_COUNTRY_NAME,
  parseCompositeRiskMap,
  PRICE_FILTER_OPTIONS,
  RISK_FILTER_OPTIONS,
  STAY_OPT_LIST,
  STAY_OPT_META,
  VACCINE_CONFIG,
  VACCINE_LIST,
  VISA_META,
  VISA_TYPE_LIST,
  type EnrichedTravelOption,
  type FilterColumn,
  type PriceLevel,
  type RiskLevel,
  type SortField,
  type SortState,
} from "./helpers";
import { TRAVEL_DONE } from "./travel-done";
import { TRAVEL_OPTIONS } from "./travel-options";
import "./travel-options.css";

function TravelOptionsList() {
  const [data, setData] = useState<TravelOption[]>(TRAVEL_OPTIONS);

  const [sort, setSort] = useState<SortState>({
    field: "season",
    direction: "asc",
  });

  const [destinationQuery, setDestinationQuery] = useState<string>("");
  const [selectedMonths, setSelectedMonths] = useState<MonthCode[]>([]);
  const [selectedRisks, setSelectedRisks] = useState<RiskLevel[]>([]);
  const [selectedStayOpts, setSelectedStayOpts] = useState<StayOption[]>([]);
  const [selectedVisas, setSelectedVisas] = useState<VisaType[]>([]);
  const [selectedVaccines, setSelectedVaccines] = useState<VaccineCode[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<PriceLevel[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);

  const [openFilter, setOpenFilter] = useState<FilterColumn | null>(null);
  const tableWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tableWrapperRef.current &&
        !tableWrapperRef.current.contains(event.target as Node)
      ) {
        setOpenFilter(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const allEnrichedRows: EnrichedTravelOption[] = useMemo(() => {
    const riskMap = parseCompositeRiskMap(rawCsv);
    return data.map((option) => {
      const score = riskMap[option.code] ?? null;
      const estimatedDays = DEFAULT_TRIP_DAYS;
      const estimatedTotalCostZL =
        option.pricePlaneZL +
        estimatedDays * option.priceStayZL +
        (option.visaPriceZL ?? 0);
      const estimatedDailyCostZL = estimatedTotalCostZL / estimatedDays;
      const priceLevel = getDailyPriceLevel(estimatedDailyCostZL);

      return {
        ...option,
        compositeRiskScore: score,
        riskLevel: score !== null ? getRiskLevel(score) : null,
        priceLevel,
        estimatedDays,
        estimatedTotalCostZL,
        estimatedDailyCostZL,
      };
    });
  }, [data]);

  const rows: EnrichedTravelOption[] = useMemo(() => {
    const filtered = allEnrichedRows.filter((item) => {
      if (selectedMonths.length > 0) {
        const isAllYear = item.bestMonths.length === 0;
        const dangerMonths = item.dangerMonths ?? [];

        const matchesMonth = selectedMonths.some(
          (month) =>
            !dangerMonths.includes(month) &&
            (isAllYear || item.bestMonths.includes(month)),
        );
        if (!matchesMonth) return false;
      }

      if (selectedRisks.length > 0) {
        if (
          item.riskLevel === null ||
          !selectedRisks.includes(item.riskLevel)
        ) {
          return false;
        }
      }

      if (
        selectedStayOpts.length > 0 &&
        !selectedStayOpts.includes(item.stayOpt)
      ) {
        return false;
      }

      if (selectedVisas.length > 0 && !selectedVisas.includes(item.visaType)) {
        return false;
      }

      if (selectedVaccines.length > 0) {
        const vaccines = item.recommendedVaccines ?? [];
        const matchesVaccine = selectedVaccines.some((v) =>
          vaccines.includes(v),
        );
        if (!matchesVaccine) return false;
      }

      if (
        selectedPrices.length > 0 &&
        !selectedPrices.includes(item.priceLevel)
      ) {
        return false;
      }

      const normalizedQuery = destinationQuery.trim().toLowerCase();
      if (normalizedQuery.length > 0) {
        const countryName = ISO3_TO_COUNTRY_NAME[item.code.toUpperCase()] ?? "";
        const searchableText = `${item.name} ${countryName}`.toLowerCase();
        if (!searchableText.includes(normalizedQuery)) {
          return false;
        }
      }

      if (
        selectedRegions.length > 0 &&
        !selectedRegions.includes(item.region)
      ) {
        return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sort.field === "season") {
        // Pusta lista bestMonths oznacza sezon całoroczny (start od Sty = 1)
        const aStart =
          a.bestMonths.length === 0 ? 1 : getMonthIndex(a.bestMonths[0]);
        const bStart =
          b.bestMonths.length === 0 ? 1 : getMonthIndex(b.bestMonths[0]);
        const startDiff = aStart - bStart;

        const diff =
          startDiff !== 0
            ? startDiff
            : a.bestMonths.length - b.bestMonths.length;

        return sort.direction === "asc" ? diff : -diff;
      }

      if (sort.field === "avgPrice") {
        const priceDiff = a.estimatedDailyCostZL - b.estimatedDailyCostZL;
        return sort.direction === "asc" ? priceDiff : -priceDiff;
      }

      if (a.compositeRiskScore === null && b.compositeRiskScore === null) {
        return 0;
      }
      if (a.compositeRiskScore === null) return 1;
      if (b.compositeRiskScore === null) return -1;

      const riskDiff = a.compositeRiskScore - b.compositeRiskScore;
      return sort.direction === "asc" ? riskDiff : -riskDiff;
    });
  }, [
    destinationQuery,
    allEnrichedRows,
    selectedMonths,
    selectedRisks,
    selectedStayOpts,
    selectedVisas,
    selectedVaccines,
    selectedPrices,
    selectedRegions,
    sort,
  ]);

  const availableRegions: string[] = useMemo(() => {
    const unique = new Set(allEnrichedRows.map((item) => item.region));
    return Array.from(unique).sort((a, b) => a.localeCompare(b, "pl"));
  }, [allEnrichedRows]);

  const toggleItemSelection = <T,>(
    value: T,
    setter: React.Dispatch<React.SetStateAction<T[]>>,
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const handleSort = (field: SortField) => {
    setSort((prev) => {
      if (prev.field === field) {
        return {
          field,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return {
        field,
        direction: "asc",
      };
    });
  };

  const renderSortIcon = (field: SortField) => {
    if (sort.field !== field) {
      return <span className="travel-sort-icon">⇅</span>;
    }
    return (
      <span className="travel-sort-icon travel-sort-icon--active">
        {sort.direction === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  const renderFilterButton = (column: FilterColumn, activeCount: number) => {
    const isActive = activeCount > 0;
    const isOpen = openFilter === column;

    const btnClass = [
      "travel-filter-btn",
      isActive ? "travel-filter-btn--active" : "",
      !isActive && isOpen ? "travel-filter-btn--open" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpenFilter((prev) => (prev === column ? null : column));
        }}
        title="Filtruj kolumnę"
        className={btnClass}
      >
        <span>▾</span>
        {isActive && <span className="travel-filter-count">{activeCount}</span>}
      </button>
    );
  };

  const renderPriceCell = (
    dailyCostZL: number,
    tooltip: string,
    stay: number,
  ) => {
    const badge = getDailyPriceBadge(dailyCostZL);
    const formattedPrice = `${dailyCostZL.toLocaleString("pl-PL", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })} zł`;
    const formattedStayPrice = `${stay.toLocaleString("pl-PL", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })} zł`;

    return (
      <div title={tooltip} className="travel-price-cell">
        <span
          className="travel-price-badge"
          style={{
            color: badge.color,
            backgroundColor: badge.bg,
            border: `1px solid ${badge.border}`,
          }}
        >
          {formattedPrice} ({formattedStayPrice})
        </span>
        <span className="travel-price-breakdown">/ dzień</span>
      </div>
    );
  };

  const isOptionsActive = data === TRAVEL_OPTIONS;
  const isDoneActive = data === TRAVEL_DONE;

  return (
    <div ref={tableWrapperRef}>
      <div className="no-scrollbar travel-table-scroll">
        <table className="travel-table">
          <thead>
            <tr className="travel-thead-row">
              <th className="travel-th travel-th--flag">Flaga</th>
              <th className="travel-th travel-th--destination">
                <div className="travel-search-wrapper">
                  <input
                    type="text"
                    value={destinationQuery}
                    onChange={(e) => setDestinationQuery(e.target.value)}
                    placeholder="Kierunek"
                    aria-label="Filtruj po kierunku"
                    className="travel-search-input"
                  />
                  {destinationQuery && (
                    <button
                      type="button"
                      onClick={() => setDestinationQuery("")}
                      title="Wyczyść"
                      className="travel-search-clear"
                    >
                      ×
                    </button>
                  )}
                </div>
              </th>

              {/* KOLUMNA: REGION + FILTR */}
              <th className="travel-th travel-th--relative">
                <div className="travel-th-controls">
                  <span>Region</span>
                  {renderFilterButton("region", selectedRegions.length)}
                </div>

                {openFilter === "region" && (
                  <div className="travel-dropdown travel-dropdown--region">
                    <div className="travel-dropdown-header">
                      <label className="travel-dropdown-select-all">
                        <input
                          type="checkbox"
                          checked={selectedRegions.length === 0}
                          onChange={() => setSelectedRegions([])}
                        />
                        <span>Wszystkie</span>
                      </label>
                      {selectedRegions.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedRegions([])}
                          className="travel-dropdown-clear"
                        >
                          Wyczyść
                        </button>
                      )}
                    </div>

                    <div className="travel-options-list">
                      {availableRegions.map((region) => {
                        const checked = selectedRegions.includes(region);
                        return (
                          <label
                            key={region}
                            className={`travel-option-row ${
                              checked ? "travel-option-row--checked" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItemSelection(region, setSelectedRegions)
                              }
                            />
                            <span>{region}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </th>

              {/* KOLUMNA: SEZON (SIATKA 6x2) + FILTR */}
              <th className="travel-th travel-th--relative travel-th--season">
                <div className="travel-th-controls">
                  <button
                    type="button"
                    onClick={() => handleSort("season")}
                    className={`travel-sort-btn ${
                      sort.field === "season" ? "travel-sort-btn--active" : ""
                    }`}
                    title="Sortuj po sezonie"
                  >
                    <span>Sezon</span>
                    {renderSortIcon("season")}
                  </button>
                  {renderFilterButton("season", selectedMonths.length)}
                </div>

                {openFilter === "season" && (
                  <div className="travel-dropdown travel-dropdown--season">
                    <div className="travel-dropdown-header">
                      <label className="travel-dropdown-select-all">
                        <input
                          type="checkbox"
                          checked={selectedMonths.length === 0}
                          onChange={() => setSelectedMonths([])}
                        />
                        <span>Wszystkie (Sty–Gru)</span>
                      </label>
                      {selectedMonths.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedMonths([])}
                          className="travel-dropdown-clear"
                        >
                          Wyczyść
                        </button>
                      )}
                    </div>

                    <div className="travel-months-grid">
                      {ALL_MONTHS.map((monthShort) => {
                        const checked = selectedMonths.includes(monthShort);
                        const seasonMeta = getSeasonStyle(monthShort);

                        return (
                          <label
                            key={monthShort}
                            className={`travel-month-option ${
                              checked ? "travel-month-option--checked" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItemSelection(
                                  monthShort,
                                  setSelectedMonths,
                                )
                              }
                            />
                            <span
                              className="travel-season-dot"
                              style={{ backgroundColor: seasonMeta.color }}
                            />
                            <span>{monthShort}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </th>

              {/* KOLUMNA: RODZAJ ZAGROŻENIA */}
              <th className="travel-th travel-th--danger">Uwaga</th>

              {/* KOLUMNA: KOSZT / DZIEŃ + FILTR */}
              <th className="travel-th travel-th--relative">
                <div className="travel-th-controls travel-th-controls--center">
                  <button
                    type="button"
                    onClick={() => handleSort("avgPrice")}
                    className={`travel-sort-btn travel-sort-btn--center ${
                      sort.field === "avgPrice" ? "travel-sort-btn--active" : ""
                    }`}
                    title="Sortuj po szacowanym koszcie dziennym (dla 10-dniowego wyjazdu z lotem)"
                  >
                    <span>Koszt</span>
                    {renderSortIcon("avgPrice")}
                  </button>
                  {renderFilterButton("avgPrice", selectedPrices.length)}
                </div>

                {openFilter === "avgPrice" && (
                  <div className="travel-dropdown travel-dropdown--price">
                    <div className="travel-dropdown-header">
                      <label className="travel-dropdown-select-all">
                        <input
                          type="checkbox"
                          checked={selectedPrices.length === 0}
                          onChange={() => setSelectedPrices([])}
                        />
                        <span>Wszystkie</span>
                      </label>
                      {selectedPrices.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedPrices([])}
                          className="travel-dropdown-clear"
                        >
                          Wyczyść
                        </button>
                      )}
                    </div>

                    <div className="travel-options-list">
                      {PRICE_FILTER_OPTIONS.map((opt) => {
                        const checked = selectedPrices.includes(opt.level);
                        return (
                          <label
                            key={opt.level}
                            className={`travel-option-row travel-option-row--between ${
                              checked ? "travel-option-row--checked" : ""
                            }`}
                          >
                            <span className="travel-option-label">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleItemSelection(
                                    opt.level,
                                    setSelectedPrices,
                                  )
                                }
                              />
                              <span>{opt.label}</span>
                            </span>
                            <span
                              className="travel-option-price-pill"
                              style={{
                                color: opt.color,
                                backgroundColor: opt.bg,
                              }}
                            >
                              {opt.rangeLabel}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </th>

              {/* KOLUMNA: WIZA + FILTR */}
              <th className="travel-th travel-th--relative travel-th--visa">
                <div className="travel-th-controls travel-th-controls--center travel-th-controls--tight">
                  <span>Wiza</span>
                  {renderFilterButton("visa", selectedVisas.length)}
                </div>

                {openFilter === "visa" && (
                  <div className="travel-dropdown">
                    <div className="travel-dropdown-header">
                      <label className="travel-dropdown-select-all">
                        <input
                          type="checkbox"
                          checked={selectedVisas.length === 0}
                          onChange={() => setSelectedVisas([])}
                        />
                        <span>Wszystkie</span>
                      </label>
                      {selectedVisas.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedVisas([])}
                          className="travel-dropdown-clear"
                        >
                          Wyczyść
                        </button>
                      )}
                    </div>

                    <div className="travel-options-list">
                      {VISA_TYPE_LIST.map((vType) => {
                        const checked = selectedVisas.includes(vType);
                        const meta = VISA_META[vType];
                        return (
                          <label
                            key={vType}
                            className={`travel-option-row ${
                              checked ? "travel-option-row--checked" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItemSelection(vType, setSelectedVisas)
                              }
                            />
                            <span>{meta.emoji}</span>
                            <span>{meta.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </th>

              {/* KOLUMNA: SZCZEPIENIA + FILTR */}
              <th className="travel-th travel-th--relative travel-th--vaccinate">
                <div className="travel-th-controls travel-th-controls--center travel-th-controls--tight">
                  <span>Szczepienia</span>
                  {renderFilterButton("vaccines", selectedVaccines.length)}
                </div>

                {openFilter === "vaccines" && (
                  <div className="travel-dropdown">
                    <div className="travel-dropdown-header">
                      <label className="travel-dropdown-select-all">
                        <input
                          type="checkbox"
                          checked={selectedVaccines.length === 0}
                          onChange={() => setSelectedVaccines([])}
                        />
                        <span>Wszystkie</span>
                      </label>
                      {selectedVaccines.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedVaccines([])}
                          className="travel-dropdown-clear"
                        >
                          Wyczyść
                        </button>
                      )}
                    </div>

                    <div className="travel-options-list">
                      {VACCINE_LIST.map((vCode) => {
                        const checked = selectedVaccines.includes(vCode);
                        const meta = VACCINE_CONFIG[vCode];
                        return (
                          <label
                            key={vCode}
                            className={`travel-option-row ${
                              checked ? "travel-option-row--checked" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItemSelection(vCode, setSelectedVaccines)
                              }
                            />
                            <span>{meta.icon}</span>
                            <span>{meta.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </th>

              {/* KOLUMNA: SUMARYCZNE RYZYKO + FILTR (1-4) */}
              <th className="travel-th travel-th--relative travel-th--risk">
                <div className="travel-th-controls travel-th-controls--end">
                  <button
                    type="button"
                    onClick={() => handleSort("risk")}
                    className={`travel-sort-btn travel-sort-btn--end ${
                      sort.field === "risk" ? "travel-sort-btn--active" : ""
                    }`}
                    title="Sortuj po sumarycznym ryzyku"
                  >
                    <span>Ryzyko</span>
                    {renderSortIcon("risk")}
                  </button>
                  {renderFilterButton("risk", selectedRisks.length)}
                </div>

                {openFilter === "risk" && (
                  <div className="travel-dropdown travel-dropdown--risk">
                    <div className="travel-dropdown-header">
                      <label className="travel-dropdown-select-all">
                        <input
                          type="checkbox"
                          checked={selectedRisks.length === 0}
                          onChange={() => setSelectedRisks([])}
                        />
                        <span>Wszystkie (1–4)</span>
                      </label>
                      {selectedRisks.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedRisks([])}
                          className="travel-dropdown-clear"
                        >
                          Wyczyść
                        </button>
                      )}
                    </div>

                    <div className="travel-options-list">
                      {RISK_FILTER_OPTIONS.map((opt) => {
                        const checked = selectedRisks.includes(opt.level);
                        return (
                          <label
                            key={opt.level}
                            className={`travel-option-row ${
                              checked ? "travel-option-row--checked" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItemSelection(opt.level, setSelectedRisks)
                              }
                            />
                            <span
                              className="travel-risk-dot"
                              style={{ backgroundColor: opt.color }}
                            />
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </th>

              {/* KOLUMNA: TYP + FILTR */}
              <th className="travel-th travel-th--relative travel-th--type">
                <div className="travel-th-controls travel-th-controls--center travel-th-controls--tight">
                  <span>Typ</span>
                  {renderFilterButton("stayOpt", selectedStayOpts.length)}
                </div>

                {openFilter === "stayOpt" && (
                  <div className="travel-dropdown travel-dropdown--type">
                    <div className="travel-dropdown-header">
                      <label className="travel-dropdown-select-all">
                        <input
                          type="checkbox"
                          checked={selectedStayOpts.length === 0}
                          onChange={() => setSelectedStayOpts([])}
                        />
                        <span>Wszystkie</span>
                      </label>
                      {selectedStayOpts.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedStayOpts([])}
                          className="travel-dropdown-clear"
                        >
                          Wyczyść
                        </button>
                      )}
                    </div>

                    <div className="travel-options-list">
                      {STAY_OPT_LIST.map((opt) => {
                        const checked = selectedStayOpts.includes(opt);
                        const meta = STAY_OPT_META[opt];
                        return (
                          <label
                            key={opt}
                            className={`travel-option-row ${
                              checked ? "travel-option-row--checked" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItemSelection(opt, setSelectedStayOpts)
                              }
                            />
                            <span>{meta.emoji}</span>
                            <span>{meta.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={9} className="travel-td--empty">
                  Brak kierunków spełniających wybrane kryteria filtrowania.
                </td>
              </tr>
            ) : (
              rows.map((item) => {
                const badge =
                  item.compositeRiskScore !== null
                    ? getRiskBadge(item.compositeRiskScore)
                    : null;
                const flagUrl = getFlagUrl(item.code);
                const vaccines = item.recommendedVaccines ?? [];
                const isAllYear = item.bestMonths.length === 0;
                const dangerMonths = item.dangerMonths ?? [];
                const dangerInfo = item.dangerType
                  ? DANGER_CONFIG[item.dangerType]
                  : null;

                return (
                  <tr key={`${item.code}-${item.name}`} className="travel-row">
                    <td className="travel-td">
                      {flagUrl ? (
                        <img
                          src={flagUrl}
                          alt={`Flaga: ${item.name}`}
                          className="travel-flag-img"
                        />
                      ) : (
                        <div className="travel-flag-placeholder" />
                      )}
                    </td>

                    <td className="travel-td">
                      <div className="travel-destination-name">{item.name}</div>
                    </td>

                    <td className="travel-td travel-region-cell">
                      {item.region}
                    </td>

                    <td className="travel-td">
                      <div className="travel-months-mini-grid">
                        {ALL_MONTHS.map((month) => {
                          const doneMonths = item.monthDone ?? [];
                          const hasDoneMonths = doneMonths.length > 0;
                          const isDone = doneMonths.includes(month);
                          const isDanger = dangerMonths.includes(month);
                          const isBest =
                            !isDanger &&
                            (isAllYear || item.bestMonths.includes(month));

                          const cellClass = [
                            "travel-month-cell",
                            hasDoneMonths && !isDone
                              ? "travel-month-cell--dimmed"
                              : "",
                            isDone ? "travel-month-cell--done" : "",
                            isDanger
                              ? "travel-month-cell--danger"
                              : isBest
                                ? "travel-month-cell--best"
                                : "",
                          ]
                            .filter(Boolean)
                            .join(" ");

                          const seasonStatus = isDanger
                            ? `Unikać${dangerInfo ? ` (${dangerInfo.label})` : ""}`
                            : isBest
                              ? isAllYear
                                ? "Sezon całoroczny"
                                : "Najlepszy sezon"
                              : "Poza głównym sezonem";

                          const tooltip = isDone
                            ? `${month} – Odwiedzono (${seasonStatus})`
                            : `${month} – ${seasonStatus}`;

                          return (
                            <span
                              key={month}
                              title={tooltip}
                              className={cellClass}
                            >
                              {month}
                            </span>
                          );
                        })}
                      </div>
                    </td>

                    <td className="travel-td travel-td--center">
                      {dangerMonths.length > 0 ? (
                        <span
                          title={
                            dangerInfo?.label ??
                            "Okres odradzany (np. huragany, tajfuny, ulewny monsun lub ekstremalne upały)"
                          }
                          className="travel-danger-badge"
                          style={{ cursor: "help" }}
                        >
                          <span>⚠</span>
                          {dangerInfo && <span>{dangerInfo.icon}</span>}
                        </span>
                      ) : (
                        <span className="travel-no-danger">—</span>
                      )}
                    </td>

                    <td className="travel-td">
                      {renderPriceCell(
                        item.estimatedDailyCostZL,
                        `Całkowity koszt (${item.estimatedDays} dni): ${item.estimatedTotalCostZL.toLocaleString("pl-PL")} zł (Loty: ${item.pricePlaneZL} zł + ${item.estimatedDays} × ${item.priceStayZL} zł${item.visaPriceZL > 0 ? ` + wiza: ${item.visaPriceZL} zł` : ""})`,
                        item.priceStayZL,
                      )}
                    </td>

                    <td className="travel-td">
                      {(() => {
                        const meta = VISA_META[item.visaType];
                        const priceText =
                          item.visaPriceZL > 0
                            ? `${item.visaPriceZL} zł`
                            : "0 zł";

                        return (
                          <span
                            title={`${meta.label} – koszt: ${priceText}`}
                            className="travel-vaccine-tile"
                          >
                            <span>{meta.emoji}</span>
                            <span>{priceText}</span>
                          </span>
                        );
                      })()}
                    </td>

                    <td className="travel-td">
                      {vaccines.length > 0 ? (
                        <div className="travel-vaccines-list">
                          {vaccines.map((vCode) => {
                            const info = VACCINE_CONFIG[vCode];
                            return (
                              <span
                                key={vCode}
                                title={`${info.label} (${vCode})`}
                                className="travel-vaccine-tile"
                              >
                                {info.icon}
                              </span>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="travel-no-data">—</span>
                      )}
                    </td>

                    <td className="travel-td">
                      {item.compositeRiskScore !== null && badge ? (
                        <span
                          className="travel-risk-badge"
                          title={`${badge.label}`}
                          style={{
                            color: badge.color,
                            backgroundColor: badge.bg,
                          }}
                        >
                          {item.compositeRiskScore} / 100
                        </span>
                      ) : (
                        <span className="travel-no-data">Brak danych</span>
                      )}
                    </td>

                    <td className="travel-td">
                      {(() => {
                        const meta = STAY_OPT_META[item.stayOpt];
                        return meta ? (
                          <span
                            title={`${meta.label} – ${meta.description}`}
                            className="travel-stay-emoji"
                          >
                            {meta.emoji}
                          </span>
                        ) : (
                          "—"
                        );
                      })()}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        <nav aria-label="Źródło danych podróży" className="travel-source-nav">
          <button
            type="button"
            onClick={() => setData(TRAVEL_OPTIONS)}
            className={`travel-source-btn ${
              isOptionsActive ? "travel-source-btn--options-active" : ""
            }`}
          >
            Do odwiedzenia ({TRAVEL_OPTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => setData(TRAVEL_DONE)}
            className={`travel-source-btn ${
              isDoneActive ? "travel-source-btn--done-active" : ""
            }`}
          >
            Odwiedzone ({TRAVEL_DONE.length})
          </button>
        </nav>
      </div>
    </div>
  );
}

export default TravelOptionsList;
