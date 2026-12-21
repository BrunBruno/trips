import type { RoutePoint } from "../../../map/RoutesMap";

export const egyptRoutes: RoutePoint[] = [
  // 1. Transfer: Lotnisko Marsa Alam (RMF) → TH Blue Lagoon
  {
    id: "egypt-01-rmf-th-blue-lagoon",
    typ: "n",
    simp: true,
    path: [
      { lat: 25.5571, lng: 34.5837 }, // RMF Marsa Alam International Airport
      { lat: 25.5415, lng: 34.6245 }, // Wyjazd na drogę nadmorską nr 65
      { lat: 25.3185, lng: 34.7485 }, // Abu Dabbab (droga 65)
      { lat: 25.0685, lng: 34.8945 }, // Marsa Alam (centrum)
      { lat: 24.912667, lng: 34.968507 }, // TH Blue Lagoon
    ],
  },

  // 2. Wycieczka: TH Blue Lagoon → Luksor (Świątynia Luksorska, Kolosy Memnona, Świątynia Hatszepsut, Dolina Królów)
  {
    id: "egypt-02-marsa-alam-luxor-trip",
    typ: "n",
    simp: true,
    path: [
      { lat: 24.912667, lng: 34.968507 }, // TH Blue Lagoon
      { lat: 25.0685, lng: 34.8945 }, // Marsa Alam (na północ drogą 65)
      { lat: 25.5415, lng: 34.6245 }, // Okolice lotniska RMF / Port Ghalib
      { lat: 26.1045, lng: 34.2785 }, // El Quseir (zjazd w głąb pustyni na drogę do Qift)
      { lat: 26.0245, lng: 33.8945 }, // Bir Umm Fawakhir / Wadi Hammamat (Pustynia Wschodnia)
      { lat: 25.9945, lng: 33.4245 }, // Laqeita (Pustynia Wschodnia)
      { lat: 25.9985, lng: 32.8185 }, // Qift (wjazd w Dolinę Nilu)
      { lat: 25.8145, lng: 32.7345 }, // Qus
      { lat: 25.6995, lng: 32.6391 }, // Świątynia Luksorska (Luxor Temple)
      { lat: 25.6445, lng: 32.6015 }, // Most na Nilu (Luxor Bridge – przeprawa na Zachodni Brzeg)
      { lat: 25.7205, lng: 32.6105 }, // Kolosy Memnona (Colossi of Memnon)
      { lat: 25.7382, lng: 32.6065 }, // Świątynia Hatszepsut (Deir el-Bahari)
      { lat: 25.7402, lng: 32.6014 }, // Dolina Królów (Valley of the Kings)
      { lat: 25.6445, lng: 32.6015 }, // Powrót przez Most na Nilu
      { lat: 25.9985, lng: 32.8185 }, // Qift (wyjazd na Pustynię Wschodnią)
      { lat: 26.1045, lng: 34.2785 }, // El Quseir (powrót na wybrzeże)
      { lat: 24.912667, lng: 34.968507 }, // TH Blue Lagoon
    ],
  },
];
