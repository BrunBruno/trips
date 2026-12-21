import type { RoutePoint } from "../../map/RoutesMap";

export const flightRoutes: RoutePoint[] = [
  // ==========================================
  // 1. MADERA (2023)
  // ==========================================
  {
    id: "flight-ktw-fnc",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 32.697667, lng: -16.774107 }, // FNC
    ],
  },

  // ==========================================
  // 2. SYCYLIA (2024)
  // ==========================================
  {
    id: "flight-ktw-cta",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 37.466681, lng: 15.064284 }, // CTA
    ],
  },

  // ==========================================
  // 3. SRI LANKA & DUBAJ (2024)
  // ==========================================
  {
    id: "flight-ktw-dxb",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 25.256664, lng: 55.368307 }, // DXB
    ],
  },
  {
    id: "flight-dxb-cmb",
    typ: "c",
    path: [
      { lat: 25.256664, lng: 55.368307 }, // DXB
      { lat: 7.180399, lng: 79.884249 }, // CMB
    ],
  },

  // ==========================================
  // 4. BALI, KUALA LUMPUR & DOHA (2025)
  // ==========================================
  {
    id: "flight-vie-doh",
    typ: "c",
    path: [
      { lat: 48.118233, lng: 16.566228 }, // VIE
      { lat: 25.271518, lng: 51.600731 }, // DOH
    ],
  },
  {
    id: "flight-doh-kul",
    typ: "c",
    path: [
      { lat: 25.271518, lng: 51.600731 }, // DOH
      { lat: 2.743373, lng: 101.701633 }, // KUL
    ],
  },
  {
    id: "flight-kul-dps",
    typ: "c",
    path: [
      { lat: 2.743373, lng: 101.701633 }, // KUL
      { lat: -8.745633, lng: 115.168307 }, // DPS
    ],
  },

  // ==========================================
  // 5. CHORWACJA / SPLIT (2026)
  // ==========================================
  {
    id: "flight-ktw-spu",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 43.536767, lng: 16.299004 }, // SPU
    ],
  },

  // ==========================================
  // 6. MAURITIUS, MADRYT & DŻUDDA (2026)
  // ==========================================
  {
    id: "flight-krk-mad",
    typ: "c",
    path: [
      { lat: 50.08043, lng: 19.788938 }, // KRK
      { lat: 40.492736, lng: -3.563839 }, // MAD
    ],
  },
  {
    id: "flight-mad-mru",
    typ: "c",
    path: [
      { lat: 40.492736, lng: -3.563839 }, // MAD
      { lat: -20.43071, lng: 57.679108 }, // MRU
    ],
  },
  {
    id: "flight-mru-jed",
    typ: "c",
    path: [
      { lat: -20.43071, lng: 57.679108 }, // MRU
      { lat: 21.68543, lng: 39.166107 }, // JED
    ],
  },
  {
    id: "flight-jed-vie",
    typ: "c",
    path: [
      { lat: 21.68543, lng: 39.166107 }, // JED
      { lat: 48.118233, lng: 16.566228 }, // VIE
    ],
  },

  // ==========================================
  // 7. POZOSTAŁE KIERUNKI Z KTW
  // ==========================================
  {
    id: "flight-ktw-mir",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 35.760141, lng: 10.754125 }, // MIR (Monastyr)
    ],
  },
  {
    id: "flight-ktw-gzp",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 36.297465, lng: 32.301315 }, // GZP (Gazipaşa / Alanya)
    ],
  },
  {
    id: "flight-ktw-hrg",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 27.180332, lng: 33.807341 }, // HRG (Hurghada)
    ],
  },
  {
    id: "flight-ktw-rmf",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 25.555023, lng: 34.590764 }, // RMF (Marsa Alam)
    ],
  },
  {
    id: "flight-ktw-her",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 35.339494, lng: 25.176086 }, // HER (Heraklion)
    ],
  },
  {
    id: "flight-ktw-pfo",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 34.712181, lng: 32.488696 }, // PFO (Pafos)
    ],
  },
  {
    id: "flight-ktw-trf",
    typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 59.183896, lng: 10.258797 }, // TRF (Sandefjord Torp)
    ],
  },
  {
    id: "flight-osl-ktw",
    typ: "c",
    path: [
      { lat: 60.1934, lng: 11.098144 }, // OSL
      { lat: 50.475412, lng: 19.081145 }, // KTW
    ],
  },
];
