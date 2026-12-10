import type { RoutePoint } from "../../history/map/RoutesMap";

export const euTrainRoutes: RoutePoint[] = [
  {
    id: "vienna-airport-train",
    typ: "l",
    path: [
      { lat: 48.124542, lng: 16.556014 }, // VIE airport
      { lat: 48.132732, lng: 16.535138 },
      { lat: 48.139136, lng: 16.4933304 },
      { lat: 48.142466, lng: 16.487429 },
      { lat: 48.145831, lng: 16.477824 },
      { lat: 48.147727, lng: 16.467596 },
      { lat: 48.138993, lng: 16.453409 },
      { lat: 48.1398, lng: 16.434705 },
      { lat: 48.154716, lng: 16.42276 },
      { lat: 48.167065, lng: 16.410452 },
      { lat: 48.180414, lng: 16.386664 },
      { lat: 48.185247, lng: 16.376521 }, // Wien HBF
    ],
  },
  {
    id: "bohumin-katowice-train",
    typ: "l",
    path: [
      // ???????????
      // { lat: 49.952789, lng: 18.317825 },
      // { lat: 49.960247, lng: 18.338339 },
      // { lat: 49.972707, lng: 18.372548 },
      // { lat: 49.967632, lng: 18.391666 },
      // { lat: 49.973917, lng: 18.411451 },
      // { lat: 49.974541, lng: 18.426321 },
      // { lat: 49.985898, lng: 18.439005 },
      // { lat: 49.98863, lng: 18.45169 },
      // { lat: 49.996121, lng: 18.45887 },
      // { lat: 50.000856, lng: 18.472685 },
      // { lat: 50.035497, lng: 18.495903 },
      // { lat: 50.043945, lng: 18.492663 },
      // { lat: 50.05367, lng: 18.493396 },
      // { lat: 50.066097, lng: 18.507818 },
      // { lat: 50.075812, lng: 18.542535 },
      // { lat: 50.086327, lng: 18.544295 },
      // { lat: 50.101311, lng: 18.563557 },
      // { lat: 50.123706, lng: 18.605724 },
      // { lat: 50.144453, lng: 18.620856 },
      // { lat: 50.156934, lng: 18.663625 },
      // { lat: 50.14061, lng: 18.703865 },
      // { lat: 50.14488, lng: 18.740548 },
      // { lat: 50.14208, lng: 18.77401 },
      // { lat: 50.135851, lng: 18.795866 },
      // { lat: 50.130256, lng: 18.866425 },
      // { lat: 50.125548, lng: 18.884451 },
      // { lat: 50.124109, lng: 18.92651 },
      // { lat: 50.130242, lng: 18.962169 },
      // { lat: 50.137541, lng: 18.9669 },
      // { lat: 50.149487, lng: 18.965896 },
      // { lat: 50.165949, lng: 18.972752 },
      // { lat: 50.178069, lng: 18.960542 },
      // { lat: 50.194296, lng: 18.96087 },
      // { lat: 50.207344, lng: 18.961461 },
      // { lat: 50.218514, lng: 18.978785 },
      // { lat: 50.227508, lng: 18.976661 },
      // { lat: 50.236228, lng: 18.975747 },
      // { lat: 50.253305, lng: 18.999496 },
      // { lat: 50.257307, lng: 19.017272 }, // Katowice
    ],
  },

  {
    id: "katowice-vienna-train-v2",
    typ: "l",
    path: [
      { lat: 50.257307, lng: 19.017272 }, // Katowice
      { lat: 50.257272, lng: 19.007798 },
      { lat: 50.258338, lng: 19.00375 },
      { lat: 50.260991, lng: 18.999261 },
      { lat: 50.264003, lng: 18.989612 }, // Załęże
      { lat: 50.27813, lng: 18.944525 }, // Chorzów
      { lat: 50.297505, lng: 18.897487 },
      { lat: 50.303934, lng: 18.877646 }, // Ruda Chebzie
      { lat: 50.313765, lng: 18.860188 },
      { lat: 50.315909, lng: 18.851739 }, // Ruda Śląska
      { lat: 50.315596, lng: 18.842415 },
      { lat: 50.307185, lng: 18.816986 },
      { lat: 50.305295, lng: 18.786967 }, // Zabrze
      { lat: 50.304589, lng: 18.769395 },
      { lat: 50.296256, lng: 18.727767 },
      { lat: 50.295259, lng: 18.694538 },
      { lat: 50.301545, lng: 18.677617 }, // Gliwice
      { lat: 50.301984, lng: 18.671344 },
      { lat: 50.319086, lng: 18.647539 },
      { lat: 50.325577, lng: 18.643835 },
      { lat: 50.340433, lng: 18.622483 }, // Łabędy
      { lat: 50.350162, lng: 18.59916 },
      { lat: 50.352451, lng: 18.587709 },
      { lat: 50.356656, lng: 18.567897 }, // Rzeczyce
      { lat: 50.358109, lng: 18.509117 }, // Taciszów
      { lat: 50.366892, lng: 18.404356 }, // Rudziniec
      { lat: 50.36579, lng: 18.390631 },
      { lat: 50.351399, lng: 18.313772 }, // Sławięcice
      { lat: 50.336682, lng: 18.233811 },
      { lat: 50.330057, lng: 18.223105 },
      { lat: 50.310952, lng: 18.239296 }, // Kędzierzyn Koźle Azory
      { lat: 50.293824, lng: 18.256642 }, // Bierawa
      { lat: 50.241959, lng: 18.300904 }, // Dziergowice
      { lat: 50.232738, lng: 18.305193 },
      { lat: 50.197991, lng: 18.297839 },
      { lat: 50.156947, lng: 18.291404 }, // Nędza
      { lat: 50.139151, lng: 18.287912 },
      { lat: 50.113217, lng: 18.270456 }, // Racibórz Markowice
      { lat: 50.090558, lng: 18.226536 }, // Racibórz
      { lat: 50.070501, lng: 18.21174 },
      { lat: 50.057251, lng: 18.211923 },
      { lat: 49.988479, lng: 18.275883 }, // Krzyżanowice
      { lat: 49.972822, lng: 18.291151 },
      { lat: 49.940685, lng: 18.303362 }, //
    ],
  },

  {
    id: "bogumin-vienna-train",
    typ: "l",
    path: [
      { lat: 48.185247, lng: 16.376521 }, // Wien HBF
      { lat: 48.180414, lng: 16.386664 },
      { lat: 48.167065, lng: 16.410452 },
      { lat: 48.168545, lng: 16.416565 },
      { lat: 48.17821, lng: 16.426293 },
      { lat: 48.199626, lng: 16.440934 },
      { lat: 48.20701, lng: 16.450038 },
      { lat: 48.214572, lng: 16.446288 },
      { lat: 48.230148, lng: 16.452595 },
      { lat: 48.282796, lng: 16.479241 },
      { lat: 48.285777, lng: 16.484902 },
      { lat: 48.328295, lng: 16.677754 },
      { lat: 48.340912, lng: 16.738619 },
      { lat: 48.393612, lng: 16.840683 },
      { lat: 48.39821, lng: 16.844464 },
      { lat: 48.453531, lng: 16.849538 },
      { lat: 48.515817, lng: 16.893556 },
      { lat: 48.604091, lng: 16.901792 },
      { lat: 48.632523, lng: 16.903225 },
      { lat: 48.720916, lng: 16.865661 },
      { lat: 48.753506, lng: 16.892482 },
      { lat: 48.779221, lng: 16.920545 },
      { lat: 48.784428, lng: 16.97153 },
      { lat: 48.800475, lng: 17.02324 },
      { lat: 48.82797, lng: 17.062279 },
      { lat: 48.85596, lng: 17.121521 },
      { lat: 48.859183, lng: 17.127317 },
      { lat: 48.938054, lng: 17.29048 },
      { lat: 48.97533, lng: 17.312294 },
      { lat: 49.030945, lng: 17.375358 },
      { lat: 49.137114, lng: 17.492078 },
      { lat: 49.175039, lng: 17.503671 },
      { lat: 49.202178, lng: 17.532633 },
      { lat: 49.290297, lng: 17.486725 },
      { lat: 49.354391, lng: 17.446566 },
      { lat: 49.381001, lng: 17.452118 },
      { lat: 49.446445, lng: 17.448282 },
      { lat: 49.451159, lng: 17.437949 },
      { lat: 49.46003, lng: 17.434602 },
      { lat: 49.503185, lng: 17.484943 },
      { lat: 49.526737, lng: 17.547111 },
      { lat: 49.535238, lng: 17.609312 },
      { lat: 49.552391, lng: 17.682292 },
      { lat: 49.563076, lng: 17.740082 },
      { lat: 49.580261, lng: 17.750169 },
      { lat: 49.585688, lng: 17.792222 },
      { lat: 49.573775, lng: 17.873636 },
      { lat: 49.581927, lng: 17.891682 },
      { lat: 49.602324, lng: 17.892726 },
      { lat: 49.631106, lng: 17.91539 },
      { lat: 49.642701, lng: 17.93923 },
      { lat: 49.676561, lng: 17.981548 },
      { lat: 49.704258, lng: 18.047333 },
      { lat: 49.70812, lng: 18.071659 },
      { lat: 49.732895, lng: 18.107051 },
      { lat: 49.747749, lng: 18.147629 },
      { lat: 49.774329, lng: 18.185505 },
      { lat: 49.820872, lng: 18.208809 },
      { lat: 49.824546, lng: 18.211357 },
      { lat: 49.852152, lng: 18.268634 },
      { lat: 49.894858, lng: 18.343675 },
      { lat: 49.900602, lng: 18.358814 },
      { lat: 49.894858, lng: 18.343675 },
      { lat: 49.903401, lng: 18.340415 },
      { lat: 49.926763, lng: 18.311889 },
      { lat: 49.940685, lng: 18.303362 }, //
    ],
  },

  {
    id: "trip-2022-09-01-10802-in_tram",
    typ: "n",
    path: [
      { lat: 48.187842, lng: 16.379925 },
      { lat: 48.185077, lng: 16.373128 },
      { lat: 48.183798, lng: 16.353476 },
      { lat: 48.181855, lng: 16.353678 },
      { lat: 48.185126, lng: 16.344365 },
      { lat: 48.187906, lng: 16.340608 },
      { lat: 48.201754, lng: 16.337532 },
      { lat: 48.200195, lng: 16.334798 },
      { lat: 48.199263, lng: 16.332402 },
    ],
  },

  {
    id: "trip-2022-09-02-10812-in_train",
    typ: "l",
    path: [
      { lat: 48.1964, lng: 16.335671 }, // Wien Westbahnhof
      { lat: 48.194705, lng: 16.32846 },
      { lat: 48.192128, lng: 16.319062 },
      { lat: 48.192062, lng: 16.311464 },
      { lat: 48.193233, lng: 16.297582 },
      { lat: 48.194302, lng: 16.273675 },
      { lat: 48.197565, lng: 16.260967 },
    ],
  },
  {
    id: "trip-2022-09-02-10813-in_train",
    typ: "l",
    path: [
      { lat: 48.193233, lng: 16.297582 },
      { lat: 48.192743, lng: 16.286799 },
      { lat: 48.188864, lng: 16.281746 },
      { lat: 48.17661, lng: 16.280599 },
      { lat: 48.173615, lng: 16.28361 },
      { lat: 48.171101, lng: 16.296097 },
      { lat: 48.169606, lng: 16.30511 },
      { lat: 48.171459, lng: 16.316586 },
      { lat: 48.170194, lng: 16.322071 },
      { lat: 48.185247, lng: 16.376521 }, // Wien Hbf
    ],
  },

  {
    id: "02-ec168-wien-zurich",
    typ: "l",
    path: [
      { lat: 48.1851, lng: 16.3765 }, // Wien Hbf
      { lat: 48.2045, lng: 15.6248 }, // St. Pölten Hbf
      { lat: 48.1245, lng: 14.8721 }, // Amstetten
      { lat: 48.2904, lng: 14.2918 }, // Linz Hbf
      { lat: 48.1652, lng: 14.0285 }, // Wels Hbf
      { lat: 48.0041, lng: 13.6582 }, // Vöcklabruck
      { lat: 47.8129, lng: 13.0459 }, // Salzburg Hbf
      { lat: 47.8542, lng: 12.6418 }, // Traunstein
      { lat: 47.8561, lng: 12.1185 }, // Rosenheim
      { lat: 47.5832, lng: 12.1694 }, // Kufstein
      { lat: 47.4912, lng: 12.0628 }, // Wörgl Hbf
      { lat: 47.2633, lng: 11.401 }, // Innsbruck Hbf
      { lat: 47.2245, lng: 10.7418 }, // Imst-Pitztal
      { lat: 47.1412, lng: 10.5682 }, // Landeck-Zams
      { lat: 47.1295, lng: 10.2641 }, // St. Anton am Arlberg
      { lat: 47.1582, lng: 9.8214 }, // Bludenz
      { lat: 47.2435, lng: 9.5977 }, // Feldkirch
      { lat: 47.1672, lng: 9.5082 }, // Buchs SG
      { lat: 47.0469, lng: 9.4455 }, // Sargans (przejazd)
      { lat: 47.1242, lng: 9.2815 }, // Walenstadt (Jezioro Walen)
      { lat: 47.1365, lng: 9.0642 }, // Ziegelbrücke
      { lat: 47.1942, lng: 8.8185 }, // Pfäffikon SZ (Jezioro Zuryskie)
      { lat: 47.2585, lng: 8.6942 }, // Horgen
      { lat: 47.3782, lng: 8.5402 }, // Zürich HB
    ],
  },

  {
    id: "03-ic-zurich-chur",
    typ: "l",
    path: [
      { lat: 47.0469, lng: 9.4455 }, // Sargans
      { lat: 47.0092, lng: 9.5054 }, // Bad Ragaz
      { lat: 46.9685, lng: 9.5552 }, // Landquart
      { lat: 46.8531, lng: 9.5285 }, // Chur
    ],
  },

  {
    id: "04-re4109-chur-stmoritz",
    typ: "l",
    path: [
      { lat: 46.8531, lng: 9.5285 }, // Chur
      { lat: 46.8241, lng: 9.4085 }, // Reichenau-Tamins
      { lat: 46.7012, lng: 9.4452 }, // Thusis
      { lat: 46.6624, lng: 9.5741 }, // Tiefencastel
      { lat: 46.6716, lng: 9.6752 }, // Filisur (Wiadukt Landwasser)
      { lat: 46.6315, lng: 9.7482 }, // Bergün/Bravuogn
      { lat: 46.5885, lng: 9.7824 }, // Preda (Tunel Albula)
      { lat: 46.5512, lng: 9.8825 }, // Bever
      { lat: 46.5332, lng: 9.8741 }, // Samedan
      { lat: 46.4979, lng: 9.8459 }, // St. Moritz
    ],
  },

  {
    id: "05-re1633-stmoritz-tirano",
    typ: "l",
    path: [
      { lat: 46.4979, lng: 9.8459 }, // St. Moritz
      { lat: 46.4912, lng: 9.9035 }, // Pontresina
      { lat: 46.4562, lng: 9.9368 }, // Morteratsch
      { lat: 46.4105, lng: 10.0278 }, // Ospizio Bernina
      { lat: 46.3752, lng: 10.0294 }, // Alp Grüm
      { lat: 46.3278, lng: 10.0562 }, // Poschiavo
      { lat: 46.2785, lng: 10.0942 }, // Le Prese
      { lat: 46.2354, lng: 10.1418 }, // Brusio (Wiadukt spiralny)
      { lat: 46.2155, lng: 10.1674 }, // Tirano
    ],
  },

  {
    id: "06-bus2835a-tirano-colico",
    typ: "n",
    path: [
      { lat: 46.2155, lng: 10.1674 }, // Tirano
      { lat: 46.1752, lng: 10.0841 }, // Tresenda
      { lat: 46.1687, lng: 9.8712 }, // Sondrio
      { lat: 46.1524, lng: 9.6985 }, // Ardenno
      { lat: 46.1342, lng: 9.5718 }, // Morbegno
      { lat: 46.1421, lng: 9.4582 }, // Delebio
      { lat: 46.1355, lng: 9.3765 }, // Colico
    ],
  },

  {
    id: "07-re2835-colico-milano",
    typ: "l",
    path: [
      { lat: 46.1355, lng: 9.3765 }, // Colico
      { lat: 46.0432, lng: 9.3025 }, // Bellano
      { lat: 46.0085, lng: 9.2862 }, // Varenna-Esino
      { lat: 45.9185, lng: 9.3184 }, // Mandello del Lario
      { lat: 45.8548, lng: 9.3941 }, // Lecco
      { lat: 45.7524, lng: 9.4125 }, // Calolziocorte
      { lat: 45.6682, lng: 9.3814 }, // Carnate-Usmate
      { lat: 45.5785, lng: 9.2732 }, // Monza
      { lat: 45.498395, lng: 9.21509 },
      { lat: 45.4863, lng: 9.2049 }, // Milano Centrale
    ],
  },
  {
    id: "trip-2022-09-03-10824-in_train",

    typ: "l",
    path: [
      { lat: 45.4863, lng: 9.2049 },
      { lat: 45.498395, lng: 9.21509 },
      { lat: 45.503278, lng: 9.212997 },
      { lat: 45.5043, lng: 9.20964 },
      { lat: 45.503743, lng: 9.196698 },
      { lat: 45.510276, lng: 9.154679 },
      { lat: 45.509719, lng: 9.150571 },
      { lat: 45.506871, lng: 9.1477 },
      { lat: 45.50328, lng: 9.148849 },
      { lat: 45.495848, lng: 9.165125 },
      { lat: 45.4851, lng: 9.186646 }, // Milano Porta Garibaldi
    ],
  },

  {
    id: "trip-2022-09-03-10829-in_subway",
    typ: "n",
    path: [
      { lat: 45.487422, lng: 9.172721 }, // Cenisio
      { lat: 45.484747, lng: 9.177817 },
      { lat: 45.485714, lng: 9.182893 },
      { lat: 45.483565, lng: 9.186762 }, // Garibaldi FS
      { lat: 45.483253, lng: 9.187721 },
      { lat: 45.480422, lng: 9.186801 },
      { lat: 45.477559, lng: 9.184606 }, // Moscova
      { lat: 45.47509, lng: 9.183433 },
      { lat: 45.471904, lng: 9.182352 },
      { lat: 45.468413, lng: 9.176608 }, // Cadorna
      { lat: 45.462113, lng: 9.173574 },
      { lat: 45.457345, lng: 9.168749 },
      { lat: 45.452833, lng: 9.16975 }, // Genova GS
      // { lat: 45.448894, lng: 9.167353 },
      // { lat: 45.4437, lng: 9.167504 }, // Romolo
      // { lat: 45.437213, lng: 9.168026 }, // Famagosta
      // { lat: 45.432365, lng: 9.167554 },
    ],
  },

  {
    id: "trip-2022-09-04-10838-in_subway",
    typ: "n",
    path: [
      { lat: 45.468413, lng: 9.176608 }, // Cadorna
      { lat: 45.469436, lng: 9.180386 },
      { lat: 45.465582, lng: 9.186245 }, // Cordusio
      { lat: 45.464396, lng: 9.189347 }, // Duomo
    ],
  },
  {
    id: "trip-2022-09-05-10844-in_subway",
    typ: "n",
    path: [
      { lat: 45.483565, lng: 9.186762 }, // Garibaldi FS
      { lat: 45.483253, lng: 9.187721 },
      { lat: 45.486398, lng: 9.189816 },
      { lat: 45.484675, lng: 9.195157 }, // Gioia
      { lat: 45.483867, lng: 9.198313 },
      { lat: 45.484438, lng: 9.203047 }, // Centrale FS
    ],
  },

  // {
  //   id: "08-ic659-milano-ventimiglia",
  //   typ: "l",
  //   path: [
  //     { lat: 45.4863, lng: 9.2049 }, // Milano Centrale
  //     { lat: 45.1885, lng: 9.1442 }, // Pavia
  //     { lat: 44.9912, lng: 9.0085 }, // Voghera
  //     { lat: 44.8924, lng: 8.8641 }, // Tortona
  //     { lat: 44.7642, lng: 8.7852 }, // Novi Ligure
  //     { lat: 44.4173, lng: 8.9218 }, // Genova Piazza Principe
  //     { lat: 44.4195, lng: 8.8842 }, // Genova Sampierdarena
  //     { lat: 44.3085, lng: 8.4812 }, // Savona
  //     { lat: 44.1724, lng: 8.3485 }, // Finale Ligure
  //     { lat: 44.0485, lng: 8.2142 }, // Albenga
  //     { lat: 43.8842, lng: 8.0285 }, // Imperia
  //     { lat: 43.8165, lng: 7.7782 }, // Sanremo
  //     { lat: 43.7905, lng: 7.6083 }, // Ventimiglia
  //   ],
  // },
  // {
  //   id: "09-ter86046-ventimiglia-cannes",
  //   typ: "l",
  //   path: [
  //     { lat: 43.7905, lng: 7.6083 }, // Ventimiglia
  //     { lat: 43.7745, lng: 7.4932 }, // Menton
  //     { lat: 43.7385, lng: 7.4195 }, // Monaco-Monte-Carlo
  //     { lat: 43.7046, lng: 7.2619 }, // Nice-Ville
  //     { lat: 43.6582, lng: 7.1424 }, // Cagnes-sur-Mer
  //     { lat: 43.5854, lng: 7.1195 }, // Antibes
  //     { lat: 43.5539, lng: 7.0197 }, // Cannes
  //     { lat: 43.5492, lng: 6.9822 }, // Cannes-La-Bocca
  //   ],
  // },
  // {
  //   id: "10-ter17472-cannes-marseille",
  //   typ: "l",
  //   path: [
  //     { lat: 43.5539, lng: 7.0197 }, // Cannes
  //     { lat: 43.4235, lng: 6.7682 }, // Saint-Raphaël-Valescure
  //     { lat: 43.4582, lng: 6.4641 }, // Les Arcs-Draguignan
  //     { lat: 43.3042, lng: 6.2285 }, // Carnoules
  //     { lat: 43.1286, lng: 5.9295 }, // Toulon
  //     { lat: 43.1362, lng: 5.7524 }, // Bandol
  //     { lat: 43.1985, lng: 5.6124 }, // La Ciotat
  //     { lat: 43.2842, lng: 5.5685 }, // Aubagne
  //     { lat: 43.3027, lng: 5.3804 }, // Marseille-Saint-Charles
  //   ],
  // },
  // {
  //   id: "11-ter76554-marseille-montpellier",
  //   typ: "l",
  //   path: [
  //     { lat: 43.3027, lng: 5.3804 }, // Marseille-Saint-Charles
  //     { lat: 43.4485, lng: 5.2142 }, // Vitrolles / Rognac
  //     { lat: 43.5742, lng: 4.9825 }, // Miramas
  //     { lat: 43.6842, lng: 4.6318 }, // Arles
  //     { lat: 43.8085, lng: 4.6424 }, // Tarascon
  //     { lat: 43.8323, lng: 4.3659 }, // Nîmes
  //     { lat: 43.6785, lng: 4.1342 }, // Lunel
  //     { lat: 43.6047, lng: 3.8806 }, // Montpellier-Saint-Roch
  //   ],
  // },
  // {
  //   id: "12-ter86983-montpellier-portbou",
  //   typ: "l",
  //   path: [
  //     { lat: 43.6047, lng: 3.8806 }, // Montpellier-Saint-Roch
  //     { lat: 43.4125, lng: 3.6962 }, // Sète
  //     { lat: 43.3012, lng: 3.4685 }, // Agde
  //     { lat: 43.3362, lng: 3.2185 }, // Béziers
  //     { lat: 43.1905, lng: 3.0054 }, // Narbonne
  //     { lat: 42.9124, lng: 2.9985 }, // Leucate
  //     { lat: 42.6961, lng: 2.8794 }, // Perpignan
  //     { lat: 42.5985, lng: 2.9742 }, // Elne
  //     { lat: 42.5412, lng: 3.0245 }, // Argelès-sur-Mer
  //     { lat: 42.5185, lng: 3.0812 }, // Collioure
  //     { lat: 42.4824, lng: 3.1245 }, // Banyuls-sur-Mer
  //     { lat: 42.4412, lng: 3.1585 }, // Cerbère
  //     { lat: 42.4247, lng: 3.1579 }, // Portbou
  //   ],
  // },
  // {
  //   id: "13-re15812-portbou-girona",
  //   typ: "l",
  //   path: [
  //     { lat: 42.4247, lng: 3.1579 }, // Portbou
  //     { lat: 42.3712, lng: 3.1524 }, // Llançà
  //     { lat: 42.2645, lng: 2.9685 }, // Figueres
  //     { lat: 42.0685, lng: 2.8542 }, // Flaçà
  //     { lat: 41.9793, lng: 2.817 }, // Girona
  //   ],
  // },
  // {
  //   id: "14-buse4-girona-lloret",
  //   typ: "n",
  //   path: [
  //     { lat: 41.9793, lng: 2.817 }, // Girona Estació
  //     { lat: 41.9245, lng: 2.8185 }, // Fornells de la Selva
  //     { lat: 41.8842, lng: 2.8512 }, // Cassà de la Selva
  //     { lat: 41.8245, lng: 2.8885 }, // Llagostera
  //     { lat: 41.7685, lng: 2.8542 }, // Vidreres / C-63
  //     { lat: 41.7031, lng: 2.8434 }, // Lloret de Mar
  //   ],
  // },
  // {
  //   id: "14b-bus-lloret-barcelona",
  //   typ: "n",
  //   path: [
  //     { lat: 41.7031, lng: 2.8434 }, // Lloret de Mar Estació
  //     { lat: 41.6745, lng: 2.7912 }, // Blanes
  //     { lat: 41.6482, lng: 2.7425 }, // Malgrat de Mar
  //     { lat: 41.6135, lng: 2.6624 }, // Calella
  //     { lat: 41.5812, lng: 2.5485 }, // Arenys de Mar
  //     { lat: 41.5385, lng: 2.4442 }, // Mataró (C-32)
  //     { lat: 41.4842, lng: 2.3385 }, // Premià de Mar
  //     { lat: 41.4485, lng: 2.2485 }, // Badalona
  //     { lat: 41.4042, lng: 2.1912 }, // Glòries (Gran Via)
  //     { lat: 41.3945, lng: 2.1832 }, // Barcelona Estació del Nord
  //   ],
  // },
  // {
  //   id: "15-buse4-lloret-girona",
  //   typ: "n",
  //   path: [
  //     { lat: 41.7031, lng: 2.8434 }, // Lloret de Mar
  //     { lat: 41.7685, lng: 2.8542 }, // C-63
  //     { lat: 41.8245, lng: 2.8885 }, // Llagostera
  //     { lat: 41.8842, lng: 2.8512 }, // Cassà de la Selva
  //     { lat: 41.9245, lng: 2.8185 }, // Fornells de la Selva
  //     { lat: 41.9793, lng: 2.817 }, // Girona Estació
  //   ],
  // },
  // {
  //   id: "16-tgv9708-girona-paris",
  //   typ: "l",
  //   path: [
  //     { lat: 41.9793, lng: 2.817 }, // Girona
  //     { lat: 42.2662, lng: 2.9435 }, // Figueres-Vilafant (LGV)
  //     { lat: 42.6961, lng: 2.8794 }, // Perpignan
  //     { lat: 43.1905, lng: 3.0054 }, // Narbonne
  //     { lat: 43.6047, lng: 3.8806 }, // Montpellier-Saint-Roch
  //     { lat: 43.8323, lng: 4.3659 }, // Nîmes
  //     { lat: 43.9218, lng: 4.7862 }, // Avignon TGV
  //     { lat: 44.9918, lng: 4.9785 }, // Valence TGV
  //     { lat: 45.7606, lng: 4.8599 }, // Lyon Part-Dieu
  //     { lat: 46.3142, lng: 4.7785 }, // Mâcon-Loché TGV
  //     { lat: 46.7642, lng: 4.4985 }, // Le Creusot TGV
  //     { lat: 47.9685, lng: 3.3142 }, // Saint-Florentin (LGV Sud-Est)
  //     { lat: 48.5542, lng: 2.6585 }, // Melun
  //     { lat: 48.8448, lng: 2.3735 }, // Paris Gare de Lyon
  //   ],
  // },
  // {
  //   id: "17-ice9557-paris-mannheim",
  //   typ: "l",
  //   path: [
  //     { lat: 48.8767, lng: 2.3592 }, // Paris Est
  //     { lat: 49.2145, lng: 3.9942 }, // Champagne-Ardenne TGV
  //     { lat: 48.9485, lng: 6.1685 }, // Lorraine TGV
  //     { lat: 48.7412, lng: 7.3618 }, // Saverne
  //     { lat: 48.5851, lng: 7.7344 }, // Strasbourg
  //     { lat: 48.5762, lng: 7.8124 }, // Kehl
  //     { lat: 48.7785, lng: 8.1912 }, // Baden-Baden
  //     { lat: 48.9935, lng: 8.4012 }, // Karlsruhe Hbf
  //     { lat: 49.4796, lng: 8.4694 }, // Mannheim Hbf
  //   ],
  // },
  // {
  //   id: "18-nj470-mannheim-berlin",
  //   typ: "l",
  //   path: [
  //     { lat: 49.4796, lng: 8.4694 }, // Mannheim Hbf
  //     { lat: 49.8724, lng: 8.6302 }, // Darmstadt Hbf
  //     { lat: 50.1071, lng: 8.6638 }, // Frankfurt (Main) Hbf
  //     { lat: 50.5542, lng: 9.6841 }, // Fulda
  //     { lat: 51.3185, lng: 9.4462 }, // Kassel-Wilhelmshöhe
  //     { lat: 51.5368, lng: 9.9262 }, // Göttingen
  //     { lat: 52.3767, lng: 9.7415 }, // Hannover Hbf
  //     { lat: 52.4295, lng: 10.7885 }, // Wolfsburg Hbf
  //     { lat: 52.6132, lng: 11.8542 }, // Stendal Hbf
  //     { lat: 52.5345, lng: 13.1972 }, // Berlin-Spandau
  //     { lat: 52.5251, lng: 13.3694 }, // Berlin Hbf
  //     { lat: 52.4754, lng: 13.3655 }, // Berlin Südkreuz
  //   ],
  // },
  // {
  //   id: "19-ec171-berlin-prague",
  //   typ: "l",
  //   path: [
  //     { lat: 52.5251, lng: 13.3694 }, // Berlin Hbf
  //     { lat: 52.4754, lng: 13.3655 }, // Berlin Südkreuz
  //     { lat: 51.9642, lng: 13.5685 }, // Doberlug-Kirchhain
  //     { lat: 51.4585, lng: 13.5242 }, // Elsterwerda
  //     { lat: 51.0405, lng: 13.732 }, // Dresden Hbf
  //     { lat: 50.9185, lng: 14.1542 }, // Bad Schandau
  //     { lat: 50.7735, lng: 14.2015 }, // Děčín hl.n.
  //     { lat: 50.6585, lng: 14.0412 }, // Ústí nad Labem hl.n.
  //     { lat: 50.4245, lng: 14.2585 }, // Roudnice nad Labem
  //     { lat: 50.2412, lng: 14.3125 }, // Kralupy nad Vltavou
  //     { lat: 50.1085, lng: 14.4412 }, // Praha-Holešovice
  //     { lat: 50.0831, lng: 14.4352 }, // Praha hlavní nádraží
  //   ],
  // },
  // {
  //   id: "20-en443-prague-katowice",
  //   typ: "l",
  //   path: [
  //     { lat: 50.0831, lng: 14.4352 }, // Praha hlavní nádraží
  //     { lat: 50.0245, lng: 15.2142 }, // Kolín
  //     { lat: 50.0315, lng: 15.7562 }, // Pardubice hl.n.
  //     { lat: 49.9042, lng: 16.4412 }, // Česká Třebová
  //     { lat: 49.7742, lng: 16.9125 }, // Zábřeh na Moravě
  //     { lat: 49.5924, lng: 17.2785 }, // Olomouc hl.n.
  //     { lat: 49.5512, lng: 17.7285 }, // Hranice na Moravě
  //     { lat: 49.8224, lng: 18.2683 }, // Ostrava hl.n.
  //     { lat: 49.9042, lng: 18.4215 }, // Bohumín
  //     { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
  //     { lat: 49.9781, lng: 18.9482 }, // Pszczyna
  //     { lat: 50.1235, lng: 18.9882 }, // Tychy
  //     { lat: 50.2577, lng: 19.0173 }, // Katowice
  //   ],
  // },
];
