import type { RoutePoint } from "../../../map/RoutesMap";

export const croatiaRoutes: RoutePoint[] = [
  // 2. Autobus nr 37: Kaštel Lukšić → Trogir (20 lip. 2026)
  {
    id: "split-02-kastel-luksic-trogir-bus",
    typ: "n",
    simp: true,
    path: [
      { lat: 43.554197, lng: 16.358631 }, // Villa Comfort
      { lat: 43.550973, lng: 16.356347 }, // Kaštel Lukšić
      { lat: 43.549781, lng: 16.344235 }, // Kaštel Stari
      { lat: 43.551814, lng: 16.337627 }, // Kaštel Novi
      { lat: 43.546757, lng: 16.328936 }, // Kaštel Štafilić
      { lat: 43.5385, lng: 16.2945 }, // Resnik / Divulje
      { lat: 43.5245, lng: 16.2645 }, // Pantan
      { lat: 43.516531, lng: 16.249594 }, // Trogir (Dworzec autobusowy)
    ],
  },

  // 3. Rejs / prom: Trogir → Drvenik Veliki → Drvenik Mali (22 lip. 2026)
  {
    id: "split-03-ferry-trogir-drvenik",
    typ: "d",
    path: [
      { lat: 43.516531, lng: 16.249594 }, // Trogir (przystań promowa Soline)
      { lat: 43.4945, lng: 16.2145 }, // Seget Donji / Kanał Trogirski
      { lat: 43.4745, lng: 16.1785 }, // Wyjście na Kanał Drvenicki
      { lat: 43.448704, lng: 16.145569 }, // Drvenik Veliki (port)
      { lat: 43.4425, lng: 16.1145 }, // Cieśnina Drvenicka
      { lat: 43.444833, lng: 16.083033 }, // Drvenik Mali (port Borak)
    ],
  },

  // 4. Autobus nr 37: Kaštel Lukšić → Split (23 i 25 lip. 2026)
  {
    id: "split-04-kastel-luksic-split-bus",
    typ: "n",
    simp: true,
    path: [
      { lat: 43.554197, lng: 16.358631 }, // Villa Comfort
      { lat: 43.550973, lng: 16.356347 }, // Kaštel Lukšić
      { lat: 43.5545, lng: 16.3845 }, // Kaštel Kambelovac
      { lat: 43.5525, lng: 16.4045 }, // Kaštel Gomilica
      { lat: 43.546971, lng: 16.427788 }, // Kaštel Sućurac
      { lat: 43.5385, lng: 16.4685 }, // Solin (Širina)
      { lat: 43.5245, lng: 16.4545 }, // Split (ul. Domovinskog rata)
      { lat: 43.507825, lng: 16.438231 }, // Promenada Riva w Splicie
    ],
  },

  // 5. Taxi: Kaštel Lukšić → Park Pamięci / Spomen park na górze Kozjak (24 lip. 2026)
  {
    id: "split-05-kastel-luksic-spomen-park",
    typ: "n",
    simp: true,
    path: [
      { lat: 43.554197, lng: 16.358631 }, // Villa Comfort
      { lat: 43.5585, lng: 16.3445 }, // Kaštel Stari (wyjazd na Jadranską Magistralę D8)
      { lat: 43.5625, lng: 16.3185 }, // Kaštel Štafilić (zjazd w drogę na Malačkę)
      { lat: 43.5745, lng: 16.3145 }, // Serpentyny na przełęcz Malačka
      { lat: 43.581287, lng: 16.322591 }, // Park Pamięci (Spomen park Malačka)
    ],
  },

  // 6. Powrót na lotnisko: Split → SPU Zračna luka Split (25 lip. 2026)
  {
    id: "split-06-split-spu-transfer",
    typ: "n",
    simp: true,
    path: [
      { lat: 43.507825, lng: 16.438231 }, // Split (Riva / Dworzec)
      { lat: 43.5385, lng: 16.4685 }, // Solin (D8)
      { lat: 43.546971, lng: 16.427788 }, // Kaštel Sućurac (D8)
      { lat: 43.554197, lng: 16.358631 }, // Kaštel Lukšić (odbiór bagaży z Villa Comfort)
      { lat: 43.546757, lng: 16.328936 }, // Kaštel Štafilić
      { lat: 43.536767, lng: 16.299004 }, // SPU Zračna luka Split
    ],
  },

  // 1. Samochód: Sosnowiec → Orebić (przez Czechy, Austrię, Słowenię, Chorwację i Most Pelješki)
  {
    id: "car-sosnowiec-orebic",
    simp: true,
    path: [
      { lat: 50.2862, lng: 19.1041 }, // Sosnowiec
      { lat: 50.2577, lng: 19.0173 }, // Katowice (A4)
      { lat: 50.2645, lng: 18.6661 }, // Gliwice - węzeł Sośnica (wjazd na A1)
      { lat: 49.9042, lng: 18.4215 }, // Gorzyczki / Bohumín (granica PL/CZ)
      { lat: 49.8224, lng: 18.2683 }, // Ostrava (D1)
      { lat: 49.5938, lng: 17.2509 }, // Olomouc (D1 / D46)
      { lat: 49.1951, lng: 16.6068 }, // Brno (D52)
      { lat: 48.7945, lng: 16.6345 }, // Mikulov / Drasenhofen (granica CZ/AT)
      { lat: 48.2082, lng: 16.3738 }, // Wiedeń (A5 / S1 / A2)
      { lat: 47.0707, lng: 15.4395 }, // Graz (A2 / A9)
      { lat: 46.6785, lng: 15.6345 }, // Spielfeld / Šentilj (granica AT/SLO)
      { lat: 46.5547, lng: 15.6459 }, // Maribor (A1 / A4)
      { lat: 46.2715, lng: 15.8645 }, // Gruškovje / Macelj (granica SLO/HR)
      { lat: 45.8151, lng: 15.9819 }, // Zagrzeb (A2 / obwodnica A3)
      { lat: 45.4929, lng: 15.5553 }, // Karlovac (A1)
      { lat: 44.5445, lng: 15.3745 }, // Gospić (A1)
      { lat: 44.1194, lng: 15.2314 }, // Zadar - zjazd / obwodnica (A1)
      { lat: 43.7351, lng: 15.8952 }, // Šibenik (A1)
      { lat: 43.5545, lng: 16.4845 }, // Dugopolje / Split (A1)
      { lat: 43.3545, lng: 16.9145 }, // Zagvozd / tunel Sv. Ilija (A1)
      { lat: 43.0585, lng: 17.4345 }, // Ploče / koniec autostrady A1
      { lat: 42.9315, lng: 17.5345 }, // Komarna - Most Pelješki (Pelješki most)
      { lat: 42.9145, lng: 17.5245 }, // Brijesta (półwysep Pelješac)
      { lat: 42.9045, lng: 17.4245 }, // Janjina (D414)
      { lat: 42.9445, lng: 17.3145 }, // Potomje / tunel Dingač (D414)
      { lat: 42.9765, lng: 17.1755 }, // Orebić
    ],
  },

  // 2. Prom (Jadrolinija): Orebić ↔ Korčula (Dominče)
  {
    id: "ferry-orebic-korcula",
    typ: "d",
    path: [
      { lat: 42.9742, lng: 17.1768 }, // Orebić (przystań promowa)
      { lat: 42.9645, lng: 17.1585 }, // Kanał Pelješki (Pelješki kanal)
      { lat: 42.9538, lng: 17.1432 }, // Dominče / Korčula (przystań promowa)
    ],
  },

  // 3. Samochód: Orebić → Dubrownik (przez Ston i Jadranską Magistralę D8)
  {
    id: "car-orebic-dubrovnik",
    simp: true,
    path: [
      { lat: 42.9765, lng: 17.1755 }, // Orebić
      { lat: 42.9445, lng: 17.3145 }, // Potomje (D414)
      { lat: 42.9045, lng: 17.4245 }, // Janjina (D414)
      { lat: 42.8645, lng: 17.5645 }, // Prapratno (D414)
      { lat: 42.8385, lng: 17.6965 }, // Ston (D414)
      { lat: 42.8145, lng: 17.7445 }, // Zaton Doli (wjazd na D8)
      { lat: 42.7845, lng: 17.8945 }, // Slano (D8)
      { lat: 42.7145, lng: 18.0145 }, // Trsteno / Orašac (D8)
      { lat: 42.6685, lng: 18.0815 }, // Most Franjo Tuđmana (D8)
      { lat: 42.6412, lng: 18.1085 }, // Dubrownik
    ],
  },

  // 4. Samochód: Orebić → Zadar (Most Pelješki + autostrada A1)
  {
    id: "car-orebic-zadar",
    simp: true,
    path: [
      { lat: 42.9765, lng: 17.1755 }, // Orebić
      { lat: 42.9445, lng: 17.3145 }, // Potomje (D414)
      { lat: 42.9045, lng: 17.4245 }, // Janjina (D414)
      { lat: 42.9145, lng: 17.5245 }, // Brijesta (półwysep Pelješac)
      { lat: 42.9315, lng: 17.5345 }, // Most Pelješki / Komarna
      { lat: 43.0585, lng: 17.4345 }, // Ploče (wjazd na A1)
      { lat: 43.3545, lng: 16.9145 }, // Zagvozd (A1)
      { lat: 43.5545, lng: 16.4845 }, // Dugopolje / Split (A1)
      { lat: 43.7351, lng: 15.8952 }, // Šibenik (A1)
      { lat: 44.0485, lng: 15.3645 }, // Zadar Istok / Zemunik (zjazd z A1)
      { lat: 44.1194, lng: 15.2314 }, // Zadar
    ],
  },

  // 5. Samochód: Zadar → Sosnowiec (powrót przez Chorwację, Słowenię, Austrię, Czechy)
  {
    id: "car-zadar-sosnowiec",
    simp: true,
    path: [
      { lat: 44.1194, lng: 15.2314 }, // Zadar
      { lat: 44.2145, lng: 15.4845 }, // Posedarje / Maslenica (wjazd na A1)
      { lat: 44.5445, lng: 15.3745 }, // Gospić (A1)
      { lat: 45.4929, lng: 15.5553 }, // Karlovac (A1)
      { lat: 45.8151, lng: 15.9819 }, // Zagrzeb (A3 / A2)
      { lat: 46.2715, lng: 15.8645 }, // Macelj / Gruškovje (granica HR/SLO)
      { lat: 46.5547, lng: 15.6459 }, // Maribor (A4 / A1)
      { lat: 46.6785, lng: 15.6345 }, // Šentilj / Spielfeld (granica SLO/AT)
      { lat: 47.0707, lng: 15.4395 }, // Graz (A9 / A2)
      { lat: 48.2082, lng: 16.3738 }, // Wiedeń (A2 / S1 / A5)
      { lat: 48.7945, lng: 16.6345 }, // Drasenhofen / Mikulov (granica AT/CZ)
      { lat: 49.1951, lng: 16.6068 }, // Brno (D52 / D1)
      { lat: 49.5938, lng: 17.2509 }, // Olomouc (D46 / D1)
      { lat: 49.8224, lng: 18.2683 }, // Ostrava (D1)
      { lat: 49.9042, lng: 18.4215 }, // Bohumín / Gorzyczki (granica CZ/PL)
      { lat: 50.2645, lng: 18.6661 }, // Gliwice - węzeł Sośnica (A1 / A4)
      { lat: 50.2577, lng: 19.0173 }, // Katowice (A4 / S86)
      { lat: 50.2862, lng: 19.1041 }, // Sosnowiec
    ],
  },
];
