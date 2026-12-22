import type { ComponentType, CSSProperties, JSX } from "react";

export type ViewType = "table" | "images" | "map";

export type Transit =
  | "plane"
  | "car"
  | "ferry"
  | "taxi"
  | "tuktuk"
  | "bus"
  | "train"
  | "metro";

export type CountryRecord = {
  name: string;
  country?: string;
  folder: string;
  year: number;
  month?: number;
  flag: ComponentType;
  maps?: Position[];
  history?: MyHistory[];
  coverCount?: number;
  transit?: {
    from: string;
    to: string;
    through?: string;
    type?: Transit;
  };
};

export type Point = {
  lat: number;
  lng: number;
  cap: string;
  // undefined - default, red mark
  // l - airports, stations - blue mark
  // n - hotels, apartments - yellow makr
  // d - done places - green mark
  // x - invisible mark
  // b - grey, low opacity mark
  typ?: "l" | "n" | "x" | "d" | "b" | "c";
  imgs?: number[];
};
export type Position = {
  points: Point[];
  zoom: number;
};
export type MyHistory = {
  date: string;
  name: string;
  transit?: {
    from: string;
    to: string;
    type?: Transit;
  };
  sleep?: {
    name: string;
    styles?: CSSProperties;
  };
  trip?: {
    to: string;
    styles?: CSSProperties;
    type: Transit;
  };
  images: number[];
  captions?: {
    [key in number]: string;
  };
  position: Position;
  position2?: Position;

  svg?: {
    item: JSX.Element;
    styles?: CSSProperties;
  };
  svg2?: {
    item: JSX.Element;
    styles?: CSSProperties;
  };
  imgs?: {
    items: string[];
    styles?: CSSProperties;
  };
  img?: JSX.Element;
  imgStyles?: CSSProperties;
  hid?: 1;
  food?: {
    name: string;
    img: number;
    styles?: CSSProperties;
  };
};

export type YearRecord = {
  year: string;
  folder: string;
  history?: MyHistory[];
  coverCount?: number;
};

export type MonthCode =
  | "Sty"
  | "Lut"
  | "Mar"
  | "Kwi"
  | "Maj"
  | "Cze"
  | "Lip"
  | "Sie"
  | "Wrz"
  | "Paź"
  | "Lis"
  | "Gru";

export type DangerType =
  | "CYCLONES"
  | "MONSOON"
  | "RAINY_SEASON"
  | "EXTREME_HEAT"
  | "EXTREME_COLD"
  | "ROUGH_SEAS";

// export type VaccineCode =
//   | "YF" // Żółta gorączka (Yellow Fever)
//   | "HEP_A" // WZW A
//   | "HEP_B" // WZW B
//   | "TYPHOID" // Dur brzuszny
//   | "TETANUS" // Tężec / błonica / krztusiec (dawka przypominająca)
//   | "RABIES" // Wścieklizna (szczególnie przy trekkingu / zwierzętach)
//   | "JE" // Japońskie zapalenie mózgu
//   | "CHOLERA" // Cholera / biegunka podróżnych
//   | "TBE" // Kleszczowe zapalenie mózgu
//   | "MENINGO"; // Meningokoki
export type VaccineCode =
  | "YEL" // Żółta gorączka
  | "HPA" // WZW A
  | "HPB" // WZW B
  | "TYP" // Dur brzuszny
  | "TET" // Tężec / błonica / krztusiec
  | "RAB" // Wścieklizna
  | "JAE" // Japońskie zapalenie mózgu
  | "CHO" // Cholera
  | "TBE" // Kleszczowe zapalenie mózgu
  | "MEN"; // Meningokoki

export type StayOption = "HOTEL" | "SIGHTSEEING" | "STOPOVER";
export type VisaType = "NONE" | "ONLINE" | "ON_ARRIVAL";
export interface TravelOption {
  code: string;
  name: string;
  region: string;
  bestMonths: MonthCode[];
  monthDone?: MonthCode[];
  dangerMonths: MonthCode[];
  dangerType?: DangerType;
  pricePlaneZL: number;
  priceStayZL: number;
  stayOpt: StayOption;
  visaType: VisaType;
  visaPriceZL: number;
  recommendedVaccines: VaccineCode[];
}

export interface CountrySafetyMetrics {
  code: string;
  raw: {
    govAdvisory: number; // 1 - 4
    stabilityIndex: number; // 1 - 5
    informRisk: number; // 0 - 10
    worldRisk: number; // 0 - 100
  };
  normalized: {
    govAdvisory: number; // 0 - 100
    stabilityIndex: number; // 0 - 100
    informRisk: number; // 0 - 100
    worldRisk: number; // 0 - 100
  };
  compositeRiskScore: number; // 0 - 100
  updatedAt: string;
}

export type SafetyScoresMap = Record<string, CountrySafetyMetrics>;

export type MapCameraState = {
  center?: { lat: number; lng: number };
  zoom?: number;
};

export type SharedMapCameraProps = {
  camera?: MapCameraState;
  onCameraChange?: (camera: MapCameraState) => void;
};
