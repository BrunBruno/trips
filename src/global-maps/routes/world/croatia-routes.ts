import type { RoutePoint } from "../../../map/map-types";

export const croatiaRoutes: RoutePoint[] = [
  // Trogir-DrvenikVeli-DrvenikMali-Ferry
  {
    id: "drvenik-mali-trogir-ferry",
    typ: "d",
    path: [
      { lat: 43.450528, lng: 16.090111 }, // Drvenik Mali
      { lat: 43.450421, lng: 16.098373 },
      { lat: 43.450457, lng: 16.108041 },
      { lat: 43.451609, lng: 16.113844 },
      { lat: 43.45329, lng: 16.119053 }, //
      { lat: 43.456561, lng: 16.124718 },
      { lat: 43.462457, lng: 16.130241 },
      { lat: 43.470867, lng: 16.139339 },
      { lat: 43.478394, lng: 16.154716 },
      { lat: 43.481819, lng: 16.171968 },
      { lat: 43.484214, lng: 16.187394 },
      { lat: 43.488013, lng: 16.192544 }, //
      { lat: 43.493635, lng: 16.193145 },
      { lat: 43.498764, lng: 16.197486 },
      { lat: 43.502593, lng: 16.204138 },
      { lat: 43.506297, lng: 16.207056 },
      { lat: 43.510005, lng: 16.208451 },
      { lat: 43.507705, lng: 16.212584 },
      { lat: 43.506288, lng: 16.215137 },
      { lat: 43.497412, lng: 16.240739 },
      { lat: 43.49626, lng: 16.246803 },
      { lat: 43.495802, lng: 16.253333 },
      { lat: 43.496346, lng: 16.259019 },
      { lat: 43.496653, lng: 16.259896 },
      { lat: 43.499114, lng: 16.258268 },
      { lat: 43.504802, lng: 16.252796 },
      { lat: 43.508973, lng: 16.242711 },
      { lat: 43.510249, lng: 16.235201 },
      { lat: 43.511365, lng: 16.234572 },
      { lat: 43.512522, lng: 16.235581 },
      { lat: 43.51358, lng: 16.24116 },
      { lat: 43.514358, lng: 16.247125 },
      { lat: 43.514674, lng: 16.247647 },
      { lat: 43.515094, lng: 16.247856 }, // Trogir
    ],
  },
  {
    id: "trogir-seget-ferry",
    typ: "d",
    path: [
      { lat: 43.512526, lng: 16.235601 },
      { lat: 43.510982, lng: 16.229194 },
      { lat: 43.509285, lng: 16.22428 },
      { lat: 43.508072, lng: 16.220611 },
      { lat: 43.507402, lng: 16.216877 },
      { lat: 43.507705, lng: 16.212584 },
    ],
  },
  {
    id: "trogir-blue-lagoon-ferry",
    typ: "d",
    path: [
      { lat: 43.488013, lng: 16.192544 }, //
      { lat: 43.487235, lng: 16.19227 },
      { lat: 43.478145, lng: 16.186327 },
      { lat: 43.473163, lng: 16.18401 },
      { lat: 43.467432, lng: 16.184439 },
      { lat: 43.451075, lng: 16.18101 },
      { lat: 43.447463, lng: 16.180155 }, //
      { lat: 43.442198, lng: 16.182129 },
      { lat: 43.439549, lng: 16.182429 },
      { lat: 43.438677, lng: 16.180241 },
      { lat: 43.43983, lng: 16.177151 },
    ],
  },
  {
    id: "blue-lagoon-drvenik-veli-ferry",
    typ: "d",
    path: [
      { lat: 43.447463, lng: 16.180155 }, //
      { lat: 43.451557, lng: 16.176681 },
      { lat: 43.456576, lng: 16.171462 },
      { lat: 43.459598, lng: 16.165883 },
      { lat: 43.460536, lng: 16.156432 },
      { lat: 43.460754, lng: 16.148646 },
      { lat: 43.460847, lng: 16.136458 },
      { lat: 43.4601, lng: 16.130407 },
      { lat: 43.458044, lng: 16.128991 },
      { lat: 43.455116, lng: 16.129677 },
      { lat: 43.453184, lng: 16.131608 }, //
      { lat: 43.452281, lng: 16.136415 },
      { lat: 43.451223, lng: 16.141076 },
      { lat: 43.450896, lng: 16.143308 },
      { lat: 43.451036, lng: 16.14511 },
    ],
  },
  {
    id: "blue-lagoon-drvenik-veli-ferry",
    typ: "d",
    path: [
      { lat: 43.453184, lng: 16.131608 }, //
      { lat: 43.453737, lng: 16.127055 },
      { lat: 43.453722, lng: 16.124008 },
      { lat: 43.453597, lng: 16.121689 },
      { lat: 43.45329, lng: 16.119053 }, //
    ],
  },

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
