import type { RoutePoint } from "../history/map/RoutesMap";

export const routesMap: RoutePoint[] = [
  {
    id: "katowice-gliwice-pkp",
    typ: "l",
    path: [
      { lat: 50.25776, lng: 19.01728 }, // Katowice PKP
      { lat: 50.26118, lng: 18.99364 }, // Katowice Załęże
      { lat: 50.26478, lng: 18.94726 }, // Chorzów Batory
      { lat: 50.28562, lng: 18.91873 }, // Świętochłowice
      { lat: 50.29912, lng: 18.87124 }, // Ruda Chebzie
      { lat: 50.29912, lng: 18.82674 }, // Ruda Śląska
      { lat: 50.29985, lng: 18.78412 }, // Zabrze
      { lat: 50.30189, lng: 18.67892 }, // Gliwice PKP
    ],
  },
  {
    id: "01-ic101-katowice-wien",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2215, lng: 18.9721 }, // Katowice Ligota
      { lat: 50.1235, lng: 18.9882 }, // Tychy
      { lat: 49.9781, lng: 18.9482 }, // Pszczyna
      { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
      { lat: 49.8821, lng: 18.7324 }, // Chybie / Zebrzydowice
      { lat: 49.9042, lng: 18.4215 }, // Bohumín
      { lat: 49.8224, lng: 18.2683 }, // Ostrava hl.n.
      { lat: 49.5512, lng: 17.7285 }, // Hranice na Moravě
      { lat: 49.4521, lng: 17.4412 }, // Přerov
      { lat: 49.1924, lng: 17.5218 }, // Otrokovice
      { lat: 48.9512, lng: 17.1245 }, // Hodonín
      { lat: 48.7544, lng: 16.8851 }, // Břeclav
      { lat: 48.5682, lng: 16.7641 }, // Hohenau
      { lat: 48.3412, lng: 16.7185 }, // Gänserndorf
      { lat: 48.1851, lng: 16.3765 }, // Wien Hbf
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
      { lat: 47.3782, lng: 8.5402 }, // Zürich HB
      { lat: 47.2585, lng: 8.6942 }, // Horgen
      { lat: 47.1942, lng: 8.8185 }, // Pfäffikon SZ
      { lat: 47.1365, lng: 9.0642 }, // Ziegelbrücke
      { lat: 47.1242, lng: 9.2815 }, // Walenstadt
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
      { lat: 45.4863, lng: 9.2049 }, // Milano Centrale
    ],
  },
  {
    id: "08-ic659-milano-ventimiglia",
    typ: "l",
    path: [
      { lat: 45.4863, lng: 9.2049 }, // Milano Centrale
      { lat: 45.1885, lng: 9.1442 }, // Pavia
      { lat: 44.9912, lng: 9.0085 }, // Voghera
      { lat: 44.8924, lng: 8.8641 }, // Tortona
      { lat: 44.7642, lng: 8.7852 }, // Novi Ligure
      { lat: 44.4173, lng: 8.9218 }, // Genova Piazza Principe
      { lat: 44.4195, lng: 8.8842 }, // Genova Sampierdarena
      { lat: 44.3085, lng: 8.4812 }, // Savona
      { lat: 44.1724, lng: 8.3485 }, // Finale Ligure
      { lat: 44.0485, lng: 8.2142 }, // Albenga
      { lat: 43.8842, lng: 8.0285 }, // Imperia
      { lat: 43.8165, lng: 7.7782 }, // Sanremo
      { lat: 43.7905, lng: 7.6083 }, // Ventimiglia
    ],
  },
  {
    id: "09-ter86046-ventimiglia-cannes",
    typ: "l",
    path: [
      { lat: 43.7905, lng: 7.6083 }, // Ventimiglia
      { lat: 43.7745, lng: 7.4932 }, // Menton
      { lat: 43.7385, lng: 7.4195 }, // Monaco-Monte-Carlo
      { lat: 43.7046, lng: 7.2619 }, // Nice-Ville
      { lat: 43.6582, lng: 7.1424 }, // Cagnes-sur-Mer
      { lat: 43.5854, lng: 7.1195 }, // Antibes
      { lat: 43.5539, lng: 7.0197 }, // Cannes
      { lat: 43.5492, lng: 6.9822 }, // Cannes-La-Bocca
    ],
  },
  {
    id: "10-ter17472-cannes-marseille",
    typ: "l",
    path: [
      { lat: 43.5539, lng: 7.0197 }, // Cannes
      { lat: 43.4235, lng: 6.7682 }, // Saint-Raphaël-Valescure
      { lat: 43.4582, lng: 6.4641 }, // Les Arcs-Draguignan
      { lat: 43.3042, lng: 6.2285 }, // Carnoules
      { lat: 43.1286, lng: 5.9295 }, // Toulon
      { lat: 43.1362, lng: 5.7524 }, // Bandol
      { lat: 43.1985, lng: 5.6124 }, // La Ciotat
      { lat: 43.2842, lng: 5.5685 }, // Aubagne
      { lat: 43.3027, lng: 5.3804 }, // Marseille-Saint-Charles
    ],
  },
  {
    id: "11-ter76554-marseille-montpellier",
    typ: "l",
    path: [
      { lat: 43.3027, lng: 5.3804 }, // Marseille-Saint-Charles
      { lat: 43.4485, lng: 5.2142 }, // Vitrolles / Rognac
      { lat: 43.5742, lng: 4.9825 }, // Miramas
      { lat: 43.6842, lng: 4.6318 }, // Arles
      { lat: 43.8085, lng: 4.6424 }, // Tarascon
      { lat: 43.8323, lng: 4.3659 }, // Nîmes
      { lat: 43.6785, lng: 4.1342 }, // Lunel
      { lat: 43.6047, lng: 3.8806 }, // Montpellier-Saint-Roch
    ],
  },
  {
    id: "12-ter86983-montpellier-portbou",
    typ: "l",
    path: [
      { lat: 43.6047, lng: 3.8806 }, // Montpellier-Saint-Roch
      { lat: 43.4125, lng: 3.6962 }, // Sète
      { lat: 43.3012, lng: 3.4685 }, // Agde
      { lat: 43.3362, lng: 3.2185 }, // Béziers
      { lat: 43.1905, lng: 3.0054 }, // Narbonne
      { lat: 42.9124, lng: 2.9985 }, // Leucate
      { lat: 42.6961, lng: 2.8794 }, // Perpignan
      { lat: 42.5985, lng: 2.9742 }, // Elne
      { lat: 42.5412, lng: 3.0245 }, // Argelès-sur-Mer
      { lat: 42.5185, lng: 3.0812 }, // Collioure
      { lat: 42.4824, lng: 3.1245 }, // Banyuls-sur-Mer
      { lat: 42.4412, lng: 3.1585 }, // Cerbère
      { lat: 42.4247, lng: 3.1579 }, // Portbou
    ],
  },
  {
    id: "13-re15812-portbou-girona",
    typ: "l",
    path: [
      { lat: 42.4247, lng: 3.1579 }, // Portbou
      { lat: 42.3712, lng: 3.1524 }, // Llançà
      { lat: 42.2645, lng: 2.9685 }, // Figueres
      { lat: 42.0685, lng: 2.8542 }, // Flaçà
      { lat: 41.9793, lng: 2.817 }, // Girona
    ],
  },
  {
    id: "14-buse4-girona-lloret",
    typ: "n",
    path: [
      { lat: 41.9793, lng: 2.817 }, // Girona Estació
      { lat: 41.9245, lng: 2.8185 }, // Fornells de la Selva
      { lat: 41.8842, lng: 2.8512 }, // Cassà de la Selva
      { lat: 41.8245, lng: 2.8885 }, // Llagostera
      { lat: 41.7685, lng: 2.8542 }, // Vidreres / C-63
      { lat: 41.7031, lng: 2.8434 }, // Lloret de Mar
    ],
  },
  {
    id: "14b-bus-lloret-barcelona",
    typ: "n",
    path: [
      { lat: 41.7031, lng: 2.8434 }, // Lloret de Mar Estació
      { lat: 41.6745, lng: 2.7912 }, // Blanes
      { lat: 41.6482, lng: 2.7425 }, // Malgrat de Mar
      { lat: 41.6135, lng: 2.6624 }, // Calella
      { lat: 41.5812, lng: 2.5485 }, // Arenys de Mar
      { lat: 41.5385, lng: 2.4442 }, // Mataró (C-32)
      { lat: 41.4842, lng: 2.3385 }, // Premià de Mar
      { lat: 41.4485, lng: 2.2485 }, // Badalona
      { lat: 41.4042, lng: 2.1912 }, // Glòries (Gran Via)
      { lat: 41.3945, lng: 2.1832 }, // Barcelona Estació del Nord
    ],
  },
  {
    id: "15-buse4-lloret-girona",
    typ: "n",
    path: [
      { lat: 41.7031, lng: 2.8434 }, // Lloret de Mar
      { lat: 41.7685, lng: 2.8542 }, // C-63
      { lat: 41.8245, lng: 2.8885 }, // Llagostera
      { lat: 41.8842, lng: 2.8512 }, // Cassà de la Selva
      { lat: 41.9245, lng: 2.8185 }, // Fornells de la Selva
      { lat: 41.9793, lng: 2.817 }, // Girona Estació
    ],
  },
  {
    id: "16-tgv9708-girona-paris",
    typ: "l",
    path: [
      { lat: 41.9793, lng: 2.817 }, // Girona
      { lat: 42.2662, lng: 2.9435 }, // Figueres-Vilafant (LGV)
      { lat: 42.6961, lng: 2.8794 }, // Perpignan
      { lat: 43.1905, lng: 3.0054 }, // Narbonne
      { lat: 43.6047, lng: 3.8806 }, // Montpellier-Saint-Roch
      { lat: 43.8323, lng: 4.3659 }, // Nîmes
      { lat: 43.9218, lng: 4.7862 }, // Avignon TGV
      { lat: 44.9918, lng: 4.9785 }, // Valence TGV
      { lat: 45.7606, lng: 4.8599 }, // Lyon Part-Dieu
      { lat: 46.3142, lng: 4.7785 }, // Mâcon-Loché TGV
      { lat: 46.7642, lng: 4.4985 }, // Le Creusot TGV
      { lat: 47.9685, lng: 3.3142 }, // Saint-Florentin (LGV Sud-Est)
      { lat: 48.5542, lng: 2.6585 }, // Melun
      { lat: 48.8448, lng: 2.3735 }, // Paris Gare de Lyon
    ],
  },
  {
    id: "17-ice9557-paris-mannheim",
    typ: "l",
    path: [
      { lat: 48.8767, lng: 2.3592 }, // Paris Est
      { lat: 49.2145, lng: 3.9942 }, // Champagne-Ardenne TGV
      { lat: 48.9485, lng: 6.1685 }, // Lorraine TGV
      { lat: 48.7412, lng: 7.3618 }, // Saverne
      { lat: 48.5851, lng: 7.7344 }, // Strasbourg
      { lat: 48.5762, lng: 7.8124 }, // Kehl
      { lat: 48.7785, lng: 8.1912 }, // Baden-Baden
      { lat: 48.9935, lng: 8.4012 }, // Karlsruhe Hbf
      { lat: 49.4796, lng: 8.4694 }, // Mannheim Hbf
    ],
  },
  {
    id: "18-nj470-mannheim-berlin",
    typ: "l",
    path: [
      { lat: 49.4796, lng: 8.4694 }, // Mannheim Hbf
      { lat: 49.8724, lng: 8.6302 }, // Darmstadt Hbf
      { lat: 50.1071, lng: 8.6638 }, // Frankfurt (Main) Hbf
      { lat: 50.5542, lng: 9.6841 }, // Fulda
      { lat: 51.3185, lng: 9.4462 }, // Kassel-Wilhelmshöhe
      { lat: 51.5368, lng: 9.9262 }, // Göttingen
      { lat: 52.3767, lng: 9.7415 }, // Hannover Hbf
      { lat: 52.4295, lng: 10.7885 }, // Wolfsburg Hbf
      { lat: 52.6132, lng: 11.8542 }, // Stendal Hbf
      { lat: 52.5345, lng: 13.1972 }, // Berlin-Spandau
      { lat: 52.5251, lng: 13.3694 }, // Berlin Hbf
      { lat: 52.4754, lng: 13.3655 }, // Berlin Südkreuz
    ],
  },
  {
    id: "19-ec171-berlin-prague",
    typ: "l",
    path: [
      { lat: 52.5251, lng: 13.3694 }, // Berlin Hbf
      { lat: 52.4754, lng: 13.3655 }, // Berlin Südkreuz
      { lat: 51.9642, lng: 13.5685 }, // Doberlug-Kirchhain
      { lat: 51.4585, lng: 13.5242 }, // Elsterwerda
      { lat: 51.0405, lng: 13.732 }, // Dresden Hbf
      { lat: 50.9185, lng: 14.1542 }, // Bad Schandau
      { lat: 50.7735, lng: 14.2015 }, // Děčín hl.n.
      { lat: 50.6585, lng: 14.0412 }, // Ústí nad Labem hl.n.
      { lat: 50.4245, lng: 14.2585 }, // Roudnice nad Labem
      { lat: 50.2412, lng: 14.3125 }, // Kralupy nad Vltavou
      { lat: 50.1085, lng: 14.4412 }, // Praha-Holešovice
      { lat: 50.0831, lng: 14.4352 }, // Praha hlavní nádraží
    ],
  },
  {
    id: "20-en443-prague-katowice",
    typ: "l",
    path: [
      { lat: 50.0831, lng: 14.4352 }, // Praha hlavní nádraží
      { lat: 50.0245, lng: 15.2142 }, // Kolín
      { lat: 50.0315, lng: 15.7562 }, // Pardubice hl.n.
      { lat: 49.9042, lng: 16.4412 }, // Česká Třebová
      { lat: 49.7742, lng: 16.9125 }, // Zábřeh na Moravě
      { lat: 49.5924, lng: 17.2785 }, // Olomouc hl.n.
      { lat: 49.5512, lng: 17.7285 }, // Hranice na Moravě
      { lat: 49.8224, lng: 18.2683 }, // Ostrava hl.n.
      { lat: 49.9042, lng: 18.4215 }, // Bohumín
      { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
      { lat: 49.9781, lng: 18.9482 }, // Pszczyna
      { lat: 50.1235, lng: 18.9882 }, // Tychy
      { lat: 50.2577, lng: 19.0173 }, // Katowice
    ],
  },
  {
    id: "eip-katowice-malbork",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2785, lng: 19.1268 }, // Sosnowiec Główny
      { lat: 50.3268, lng: 19.1312 }, // Będzin
      { lat: 50.3245, lng: 19.1885 }, // Dąbrowa Górnicza
      { lat: 50.4832, lng: 19.4235 }, // Zawiercie (wjazd na CMK)
      { lat: 50.7425, lng: 19.8312 }, // Włoszczowa Północ
      { lat: 51.0245, lng: 20.0542 }, // Opoczno Południe
      { lat: 51.4042, lng: 20.3815 }, // Idzikowice
      { lat: 51.8215, lng: 20.5142 }, // Mszczonów
      { lat: 52.0842, lng: 20.6285 }, // Grodzisk Mazowiecki (zjazd z CMK)
      { lat: 52.1785, lng: 20.7985 }, // Pruszków
      { lat: 52.2198, lng: 20.9652 }, // Warszawa Zachodnia
      { lat: 52.2288, lng: 21.0032 }, // Warszawa Centralna
      { lat: 52.2515, lng: 21.0518 }, // Warszawa Wschodnia
      { lat: 52.3985, lng: 20.9342 }, // Legionowo
      { lat: 52.4542, lng: 20.7285 }, // Nowy Dwór Mazowiecki
      { lat: 52.5785, lng: 20.8042 }, // Nasielsk
      { lat: 52.8742, lng: 20.6085 }, // Ciechanów
      { lat: 53.1125, lng: 20.3712 }, // Mława
      { lat: 53.2355, lng: 20.1742 }, // Działdowo
      { lat: 53.5842, lng: 19.5645 }, // Iława Główna
      { lat: 53.7585, lng: 19.3542 }, // Susz
      { lat: 53.8342, lng: 19.1945 }, // Prabuty
      { lat: 54.0365, lng: 19.0352 }, // Malbork
    ],
  },
  {
    id: "katowice-krakow-pkp",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2575, lng: 19.0628 }, // Katowice Zawodzie
      { lat: 50.2512, lng: 19.0985 }, // Katowice Szopienice Południowe
      { lat: 50.2412, lng: 19.1425 }, // Mysłowice
      { lat: 50.2442, lng: 19.2245 }, // Jaworzno Ciężkowice / Brzęczkowice
      { lat: 50.2645, lng: 19.2612 }, // Jaworzno Szczakowa
      { lat: 50.2285, lng: 19.3485 }, // Balin
      { lat: 50.1685, lng: 19.4542 }, // Trzebinia
      { lat: 50.1485, lng: 19.5312 }, // Dulowa
      { lat: 50.1325, lng: 19.5785 }, // Wola Filipowska
      { lat: 50.1385, lng: 19.6342 }, // Krzeszowice
      { lat: 50.1265, lng: 19.7142 }, // Rudawa
      { lat: 50.1145, lng: 19.7985 }, // Zabierzów
      { lat: 50.0985, lng: 19.8642 }, // Kraków Mydlniki
      { lat: 50.0842, lng: 19.9085 }, // Kraków Bronowice
      { lat: 50.0755, lng: 19.9325 }, // Kraków Łobzów
      { lat: 50.0685, lng: 19.9475 }, // Kraków Główny
    ],
  },
  {
    id: "bus-katowice-zlote-piaski",
    typ: "n",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.1212, lng: 19.0194 }, // Tychy (DK1)
      { lat: 49.8226, lng: 19.058 }, // Bielsko-Biała (S1)
      { lat: 49.6846, lng: 19.1872 }, // Żywiec (S1)
      { lat: 49.607, lng: 19.1164 }, // Węgierska Górka
      { lat: 49.5015, lng: 18.9785 }, // Zwardoń / Skalité (granica PL/SK)
      { lat: 49.4065, lng: 18.7845 }, // Čadca (D3)
      { lat: 49.2231, lng: 18.7394 }, // Žilina (D1)
      { lat: 49.0748, lng: 19.3075 }, // Ružomberok (D1)
      { lat: 49.0595, lng: 20.2975 }, // Poprad (D1)
      { lat: 49.0018, lng: 21.2393 }, // Prešov (D1)
      { lat: 48.7164, lng: 21.2611 }, // Košice (D1 / R4)
      { lat: 48.5325, lng: 21.2645 }, // Milhosť / Tornyosnémeti (granica SK/HU)
      { lat: 48.1035, lng: 20.7784 }, // Miskolc (M30 / M3)
      { lat: 47.9554, lng: 21.7167 }, // Nyíregyháza (M3)
      { lat: 47.7631, lng: 22.3802 }, // Vállaj / Urziceni (granica HU/RO)
      { lat: 47.6842, lng: 22.4675 }, // Carei (DN1F)
      { lat: 47.7927, lng: 22.8859 }, // Satu Mare (DN19A)
      { lat: 47.1815, lng: 23.0575 }, // Zalău (DN1F)
      { lat: 46.7712, lng: 23.6236 }, // Cluj-Napoca (Kluż-Napoka)
      { lat: 46.5667, lng: 23.7833 }, // Turda (A3 / A10)
      { lat: 46.0764, lng: 23.5805 }, // Alba Iulia (A10 / A1)
      { lat: 45.7983, lng: 24.1256 }, // Sibiu (Sybin - A1)
      { lat: 45.5412, lng: 24.2745 }, // Brezoi / Dolina Aluty (DN7)
      { lat: 45.1047, lng: 24.3756 }, // Râmnicu Vâlcea (DN7)
      { lat: 44.8565, lng: 24.8692 }, // Pitești (A1)
      { lat: 44.4325, lng: 25.9685 }, // Bukareszt - obwodnica (DNCB / A0)
      { lat: 43.8925, lng: 25.9665 }, // Giurgiu / Ruse - Most Przyjaźni (granica RO/BG)
      { lat: 43.5333, lng: 26.5167 }, // Razgrad (E70)
      { lat: 43.2712, lng: 26.9245 }, // Shumen (A2 Hemus)
      { lat: 43.2141, lng: 27.9147 }, // Varna (A2)
      { lat: 43.2852, lng: 28.0413 }, // Złote Piaski
    ],
  },
  {
    id: "bus-katowice-leptokaria",
    typ: "n",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.0453, lng: 18.6991 }, // Żory (DK81)
      { lat: 49.8015, lng: 18.7927 }, // Skoczów (S52)
      { lat: 49.7493, lng: 18.6374 }, // Cieszyn (granica PL/CZ)
      { lat: 49.6825, lng: 18.3512 }, // Frýdek-Místek (D48)
      { lat: 49.5938, lng: 17.2509 }, // Olomouc (D35 / D46)
      { lat: 49.1951, lng: 16.6068 }, // Brno (D1 / D2)
      { lat: 48.7544, lng: 16.8851 }, // Břeclav (granica CZ/SK)
      { lat: 48.1486, lng: 17.1077 }, // Bratislava (D2)
      { lat: 48.0125, lng: 17.1542 }, // Rusovce / Rajka (granica SK/HU)
      { lat: 47.6875, lng: 17.6504 }, // Győr (M1)
      { lat: 47.4979, lng: 19.0402 }, // Budapest (obwodnica M0)
      { lat: 46.9062, lng: 19.6913 }, // Kecskemét (M5)
      { lat: 46.2531, lng: 20.1414 }, // Szeged (M43)
      { lat: 46.1667, lng: 20.7333 }, // Nagylak / Nădlac (granica HU/RO)
      { lat: 46.1866, lng: 21.3123 }, // Arad (A1)
      { lat: 45.7489, lng: 21.2087 }, // Timișoara (A1 / DN59)
      { lat: 45.4125, lng: 22.2145 }, // Caransebeș (DN6)
      { lat: 44.6369, lng: 22.6597 }, // Drobeta-Turnu Severin (DN6 / DN56A)
      { lat: 43.9912, lng: 22.9345 }, // Calafat / Widin - Most Nowa Europa (granica RO/BG)
      { lat: 43.4085, lng: 23.2257 }, // Montana (E79)
      { lat: 43.2102, lng: 23.5528 }, // Wraca (E79)
      { lat: 42.6977, lng: 23.3219 }, // Sofia (obwodnica / A3 Struma)
      { lat: 42.0209, lng: 23.0943 }, // Błagojewgrad (E79)
      { lat: 41.5667, lng: 23.2833 }, // Sandanski (E79)
      { lat: 41.3833, lng: 23.3612 }, // Kułata / Promachonas (granica BG/GR)
      { lat: 41.0845, lng: 23.5475 }, // Seres (A25)
      { lat: 40.6685, lng: 22.9412 }, // Saloniki - obwodnica (A2 / A1)
      { lat: 40.5215, lng: 22.5985 }, // Aiginio (A1)
      { lat: 40.2696, lng: 22.5061 }, // Katerini (A1)
      { lat: 40.1045, lng: 22.5485 }, // Litochoro (A1)
      { lat: 40.0602, lng: 22.5633 }, // Leptokaria
    ],
  },
  {
    id: "kreta-heraklion-balos",
    typ: "n",
    path: [
      { lat: 35.338927, lng: 25.141213 }, // Iraklion (Heraklion)
      { lat: 35.3985, lng: 24.9912 }, // Agia Pelagia (VOAK / E75)
      { lat: 35.4082, lng: 24.7845 }, // Bali (E75)
      { lat: 35.398366, lng: 24.628599 }, // Latsima
      { lat: 35.3665, lng: 24.4742 }, // Retimno (Rethymno)
      { lat: 35.3512, lng: 24.2685 }, // Georgioupoli
      { lat: 35.4815, lng: 24.0725 }, // Souda (okolice Chanii)
      { lat: 35.5185, lng: 23.9142 }, // Platanias
      { lat: 35.5442, lng: 23.7785 }, // Kolymvari
      { lat: 35.4945, lng: 23.6542 }, // Kissamos (Kastelli)
      { lat: 35.510435, lng: 23.630991 }, // Trachilos (port wypadowy na Balos)
      { lat: 35.5792, lng: 23.5885 }, // Laguna Balos (półwysep Gramvousa)
    ],
  },
  {
    id: "kreta-heraklion-agios-nikolaos",
    typ: "n",
    path: [
      { lat: 35.338927, lng: 25.141213 }, // Iraklion (Heraklion)
      { lat: 35.3285, lng: 25.2745 }, // Gouves (VOAK / E75)
      { lat: 35.318097, lng: 25.391151 }, // Limenas Chersonisou
      { lat: 35.292495, lng: 25.432819 }, // Stalida
      { lat: 35.2912, lng: 25.4642 }, // Malia
      { lat: 35.284939, lng: 25.540617 }, // Selinari
      { lat: 35.2685, lng: 25.6112 }, // Neapoli
      { lat: 35.189588, lng: 25.715733 }, // Ajos Nikolaos
      { lat: 35.261999, lng: 25.722411 }, // Elunda
    ],
  },
  {
    id: "bus-krakow-zakopane",
    typ: "n",
    path: [
      { lat: 50.0685, lng: 19.9495 }, // Kraków MDA (Dworzec Autobusowy)
      { lat: 50.0255, lng: 19.9365 }, // Kraków Łagiewniki / Borek Fałęcki
      { lat: 49.9885, lng: 19.9145 }, // Libertów (DK7)
      { lat: 49.9389, lng: 19.8914 }, // Mogilany (S7)
      { lat: 49.8912, lng: 19.9085 }, // Głogoczów (S7)
      { lat: 49.8565, lng: 19.9215 }, // Jawornik (S7)
      { lat: 49.8336, lng: 19.9408 }, // Myślenice (S7)
      { lat: 49.7664, lng: 19.9347 }, // Pcim (S7)
      { lat: 49.7185, lng: 19.9385 }, // Lubień (S7)
      { lat: 49.6845, lng: 19.9245 }, // Naprawa / Tunel pod Luboniem Małym (S7)
      { lat: 49.6512, lng: 19.9145 }, // Skomielna Biała (S7)
      { lat: 49.6125, lng: 19.9285 }, // Chabówka (S7 / DK47)
      { lat: 49.5845, lng: 19.9485 }, // Rdzawka (DK47)
      { lat: 49.5385, lng: 19.9845 }, // Klikuszowa (DK47)
      { lat: 49.4778, lng: 20.0322 }, // Nowy Targ (DK47)
      { lat: 49.4264, lng: 20.0254 }, // Szaflary (DK47)
      { lat: 49.3663, lng: 20.0018 }, // Biały Dunajec (DK47)
      { lat: 49.3385, lng: 20.0045 }, // Poronin (DK47)
      { lat: 49.2992, lng: 19.9508 }, // Zakopane (Dworzec Autobusowy)
    ],
  },
  {
    id: "bus-katowice-wroclaw",
    typ: "n",
    path: [
      { lat: 50.2589, lng: 19.0152 }, // Katowice (Sądowa / Dworzec)
      { lat: 50.2535, lng: 18.9585 }, // Chorzów Batory (A4)
      { lat: 50.2442, lng: 18.8563 }, // Ruda Śląska (A4)
      { lat: 50.2585, lng: 18.7862 }, // Zabrze (A4)
      { lat: 50.2645, lng: 18.6661 }, // Gliwice - węzeł Sośnica (A4)
      { lat: 50.3685, lng: 18.4978 }, // Pławniowice / Taciszów (A4)
      { lat: 50.4245, lng: 18.2985 }, // Strzelce Opolskie / Olszowa (A4)
      { lat: 50.4585, lng: 18.1485 }, // Góra Św. Anny (A4)
      { lat: 50.4753, lng: 17.9656 }, // Krapkowice / Gogolin (A4)
      { lat: 50.5485, lng: 17.8125 }, // Prószków / okolice Opola (A4)
      { lat: 50.6485, lng: 17.5685 }, // Niemodlin (A4)
      { lat: 50.7485, lng: 17.3485 }, // Przylesie / Brzeg (A4)
      { lat: 50.8585, lng: 17.1685 }, // Krajków / okolice Oławy (A4)
      { lat: 51.0385, lng: 16.9785 }, // Bielany Wrocławskie (węzeł A4)
      { lat: 51.0785, lng: 17.0125 }, // Wrocław Krzyki (ul. Karkonoska / Ślężna)
      { lat: 51.0968, lng: 17.0355 }, // Wrocław (Dworzec Autobusowy Wroclavia)
    ],
  },
  {
    id: "sl-01-cmb-dambulla",
    typ: "n",
    path: [
      { lat: 7.180399, lng: 79.884249 }, // CMB Bandaranaike Airport
      { lat: 7.2245, lng: 80.0215 }, // Minuwangoda / Veyangoda
      { lat: 7.3685, lng: 80.2345 }, // Polgahawela (A6)
      { lat: 7.4818, lng: 80.3609 }, // Kurunegala (A6)
      { lat: 7.6485, lng: 80.5125 }, // Gokarella (A6)
      { lat: 7.7685, lng: 80.6045 }, // Galewela (A6)
      { lat: 7.873614, lng: 80.649984 }, // Dambulla
      { lat: 7.985997, lng: 80.772929 }, // Thilina Homestay (Sigiriya)
    ],
  },

  // 2. Dambulla / Sigiriya → Kandy (24 wrz. 2024 – autobus)
  {
    id: "sl-02-dambulla-kandy",
    typ: "n",
    path: [
      { lat: 7.957203, lng: 80.760225 }, // Sigiriya
      { lat: 7.873614, lng: 80.649984 }, // Dambulla (A9)
      { lat: 7.7145, lng: 80.6245 }, // Naula (A9)
      { lat: 7.4675, lng: 80.6234 }, // Matale (A9)
      { lat: 7.3585, lng: 80.6285 }, // Akurana (A9)
      { lat: 7.290642, lng: 80.642601 }, // Kandy
    ],
  },

  // 3. Kandy → Ella (25 wrz. 2024 – słynna trasa kolejowa przez plantacje herbaty)
  {
    id: "sl-03-kandy-ella-train",
    typ: "l",
    path: [
      { lat: 7.289581, lng: 80.632353 }, // Kandy Railway Station
      { lat: 7.2565, lng: 80.5945 }, // Peradeniya Junction
      { lat: 7.1685, lng: 80.5685 }, // Gampola
      { lat: 7.0535, lng: 80.4985 }, // Nawalapitiya
      { lat: 6.9685, lng: 80.5285 }, // Watawala
      { lat: 6.8915, lng: 80.5965 }, // Hatton
      { lat: 6.9355, lng: 80.6845 }, // Talawakele
      { lat: 6.9125, lng: 80.7685 }, // Nanu Oya (Nuwara Eliya)
      { lat: 6.8685, lng: 80.8245 }, // Pattipola (najwyższy punkt kolei)
      { lat: 6.8425, lng: 80.8845 }, // Ohiya
      { lat: 6.8245, lng: 80.9385 }, // Idalgashinna
      { lat: 6.7745, lng: 80.9585 }, // Haputale
      { lat: 6.8145, lng: 81.0085 }, // Bandarawela
      { lat: 6.8585, lng: 81.0385 }, // Demodara (przed zawróceniem lub z Demodara)
      { lat: 6.875801, lng: 81.047111 }, // Ella Railway Station
    ],
  },

  // 4. Ella → Udawalawe (26/27 wrz. 2024 – taxi)
  {
    id: "sl-04-ella-udawalawe",
    typ: "n",
    path: [
      { lat: 6.87307, lng: 81.049139 }, // Ella
      { lat: 6.8345, lng: 81.0465 }, // Wodospad Ravana (A23)
      { lat: 6.7345, lng: 81.1045 }, // Wellawaya (A23 / A2)
      { lat: 6.6645, lng: 80.9845 }, // Thanamalwila (A2)
      { lat: 6.474923, lng: 80.876261 }, // Okolice Parku Narodowego Udawalawe
      { lat: 6.418512, lng: 80.82251 }, // Udawalawe
    ],
  },

  // 5. Udawalawe → Tangalle (27/28 wrz. 2024 – tuktuk)
  {
    id: "sl-05-udawalawe-tangalle",
    typ: "n",
    path: [
      { lat: 6.418512, lng: 80.82251 }, // Udawalawe
      { lat: 6.3245, lng: 80.8545 }, // Embilipitiya (A18)
      { lat: 6.2145, lng: 80.8485 }, // Nonagama (A18 / A2)
      { lat: 6.1245, lng: 80.8545 }, // Ranna (A2)
      { lat: 6.025939, lng: 80.797223 }, // Tangalle
    ],
  },

  // 6. Tangalle → Mirissa → Unawatuna (30 wrz. / 01 paź. 2024 – autobus + pociąg od Beliatta)
  {
    id: "sl-06-tangalle-beliatta-bus",
    typ: "n",
    path: [
      { lat: 6.025939, lng: 80.797223 }, // Tangalle
      { lat: 6.042253, lng: 80.737282 }, // Stacja kolejowa Beliatta
    ],
  },
  {
    id: "sl-07-beliatta-unawatuna-train",
    typ: "l",
    path: [
      { lat: 6.042253, lng: 80.737282 }, // Stacja kolejowa Beliatta
      { lat: 5.9845, lng: 80.6645 }, // Dikwella
      { lat: 5.9485, lng: 80.5353 }, // Matara
      { lat: 5.9483, lng: 80.4716 }, // Mirissa
      { lat: 5.9685, lng: 80.4245 }, // Weligama
      { lat: 5.9845, lng: 80.3245 }, // Koggala
      { lat: 6.021996, lng: 80.249145 }, // Stacja kolejowa Unawatuna
    ],
  },

  // 7. Unawatuna → Kolombo (02/03 paź. 2024 – kolej nadmorska Coastal Line)
  {
    id: "sl-08-unawatuna-colombo-train",
    typ: "l",
    path: [
      { lat: 6.021996, lng: 80.249145 }, // Stacja kolejowa Unawatuna
      { lat: 6.0345, lng: 80.2145 }, // Galle
      { lat: 6.1385, lng: 80.1015 }, // Hikkaduwa
      { lat: 6.2345, lng: 80.0545 }, // Ambalangoda
      { lat: 6.4245, lng: 79.9985 }, // Bentota / Aluthgama
      { lat: 6.5845, lng: 79.9615 }, // Kalutara South
      { lat: 6.7145, lng: 79.9085 }, // Panadura
      { lat: 6.7745, lng: 79.8825 }, // Moratuwa
      { lat: 6.8345, lng: 79.8645 }, // Mount Lavinia
      { lat: 6.8845, lng: 79.8565 }, // Bambalapitiya
      { lat: 6.933701, lng: 79.850031 }, // Colombo Fort Railway Station
    ],
  },

  // 8. Kolombo → CMB Lotnisko (04 paź. 2024 – transfer na lot powrotny)
  {
    id: "sl-09-colombo-cmb",
    typ: "n",
    path: [
      { lat: 6.936906, lng: 79.851831 }, // Kolombo
      { lat: 7.0145, lng: 79.8845 }, // Wattala / Peliyagoda (wjazd na E03)
      { lat: 7.0845, lng: 79.8915 }, // Ja-Ela (autostrada E03)
      { lat: 7.1699, lng: 79.8884 }, // Katunayake
      { lat: 7.180399, lng: 79.884249 }, // CMB Bandaranaike Airport
    ],
  },
  // ==========================================
  // 1. EUROPA (Dojazd i powrót Katowice ↔ Wiedeń)
  // ==========================================
  {
    id: "bali-01-katowice-wien",
    typ: "l",
    path: [
      { lat: 50.259712, lng: 19.01754 }, // Katowice Dworzec PKP
      { lat: 50.1235, lng: 18.9882 }, // Tychy
      { lat: 49.9781, lng: 18.9482 }, // Pszczyna
      { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
      { lat: 49.9042, lng: 18.4215 }, // Bohumín
      { lat: 49.8224, lng: 18.2683 }, // Ostrava hl.n.
      { lat: 49.4521, lng: 17.4412 }, // Přerov
      { lat: 48.7544, lng: 16.8851 }, // Břeclav
      { lat: 48.184741, lng: 16.378619 }, // Wien Hauptbahnhof
      { lat: 48.118233, lng: 16.566228 }, // VIE Flughafen Wien-Schwechat (Railjet)
    ],
  },
  {
    id: "bali-20-wien-katowice",
    typ: "l",
    path: [
      { lat: 48.118233, lng: 16.566228 }, // VIE Flughafen Wien-Schwechat
      { lat: 48.184741, lng: 16.378619 }, // Wien Hauptbahnhof
      { lat: 48.7544, lng: 16.8851 }, // Břeclav
      { lat: 49.4521, lng: 17.4412 }, // Přerov
      { lat: 49.8224, lng: 18.2683 }, // Ostrava hl.n.
      { lat: 49.9042, lng: 18.4215 }, // Bohumín
      { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
      { lat: 49.9781, lng: 18.9482 }, // Pszczyna
      { lat: 50.1235, lng: 18.9882 }, // Tychy
      { lat: 50.259712, lng: 19.01754 }, // Katowice Dworzec PKP
    ],
  },

  // ==========================================
  // 2. BALI & NUSA PENIDA (23–25 wrz. 2025)
  // ==========================================
  // Transfer z lotniska DPS do D nux House (Tuban/Kuta)
  {
    id: "bali-02-dps-dnux",
    typ: "n",
    path: [
      { lat: -8.745633, lng: 115.168307 }, // DPS Lotnisko Ngurah Rai
      { lat: -8.736988, lng: 115.165126 }, // D nux House
    ],
  },
  // Przejazd do portu Benoa
  {
    id: "bali-03-dnux-benoa",
    typ: "n",
    path: [
      { lat: -8.736988, lng: 115.165126 }, // D nux House
      { lat: -8.7385, lng: 115.1825 }, // Simpang Siur / Bali Mandara Toll
      { lat: -8.740912, lng: 115.209681 }, // Port Benoa
    ],
  },
  // Prom: Bali (Benoa) → Nusa Penida (Banjar Nyuh)
  {
    id: "bali-04-ferry-benoa-penida",
    typ: "d",
    path: [
      { lat: -8.740912, lng: 115.209681 }, // Port Benoa
      { lat: -8.715, lng: 115.345 }, // Cieśnina Badung
      { lat: -8.677029, lng: 115.488672 }, // Port Banjar Nyuh
    ],
  },
  // Nusa Penida Dzień 1: Port → Nocleg → Wschód (Diamond Beach, Teletubbies)
  {
    id: "bali-05-nusa-penida-east",
    typ: "n",
    path: [
      { lat: -8.677029, lng: 115.488672 }, // Port Banjar Nyuh
      { lat: -8.680453, lng: 115.572884 }, // Pooja Ocean View Cottage
      { lat: -8.7245, lng: 115.5985 }, // Tanglad / Pejukutan
      { lat: -8.774912, lng: 115.62026 }, // Plaża Diamond Beach
      { lat: -8.785152, lng: 115.574763 }, // Wzgórza Teletubbies
      { lat: -8.7315, lng: 115.5545 }, // Powrót przez środek wyspy
      { lat: -8.680453, lng: 115.572884 }, // Pooja Ocean View Cottage
    ],
  },
  // Nusa Penida Dzień 2: Zachód (Kelingking, Broken Beach, Crystal Bay) → Port
  {
    id: "bali-06-nusa-penida-west",
    typ: "n",
    path: [
      { lat: -8.680453, lng: 115.572884 }, // Pooja Ocean View Cottage
      { lat: -8.7185, lng: 115.5125 }, // Bunga Mekar
      { lat: -8.750409, lng: 115.473033 }, // Plaża Kelingking
      { lat: -8.732582, lng: 115.450811 }, // Broken Beach
      { lat: -8.715318, lng: 115.459079 }, // Crystal Bay
      { lat: -8.6945, lng: 115.4745 }, // Sakti
      { lat: -8.677029, lng: 115.488672 }, // Port Banjar Nyuh
    ],
  },

  // ==========================================
  // 3. GILI AIR & POWRÓT NA BALI (26–29 wrz. 2025)
  // ==========================================
  // Prom: Nusa Penida (Banjar Nyuh) → Gili Air
  {
    id: "bali-07-ferry-penida-gili",
    typ: "d",
    path: [
      { lat: -8.677029, lng: 115.488672 }, // Port Banjar Nyuh
      { lat: -8.525, lng: 115.785 }, // Cieśnina Lombok
      { lat: -8.363622, lng: 116.083124 }, // Port Gili Air
    ],
  },
  // Prom: Gili Air → Bali (Padangbai)
  {
    id: "bali-08-ferry-gili-padangbai",
    typ: "d",
    path: [
      { lat: -8.363622, lng: 116.083124 }, // Port Gili Air
      { lat: -8.455, lng: 115.795 }, // Cieśnina Lombok
      { lat: -8.533279, lng: 115.509159 }, // Port Padangbai
    ],
  },
  // Transfer: Padangbai → Ubud (Eka Bali Guest House)
  {
    id: "bali-09-padangbai-ubud",
    typ: "n",
    path: [
      { lat: -8.533279, lng: 115.509159 }, // Port Padangbai
      { lat: -8.5545, lng: 115.4085 }, // Klungkung / Kusamba
      { lat: -8.536949, lng: 115.330541 }, // Gianyar
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House (Ubud)
    ],
  },

  // ==========================================
  // 4. WYCIECZKI Z UBUD I PRZEJAZD DO KUTY (30 wrz. – 03 paź. 2025)
  // ==========================================
  // Wycieczka wokół Ubud (Małpi Gaj, Kanto Lampo, Tegallalang, Campuhan)
  {
    id: "bali-10-ubud-trip",
    typ: "n",
    path: [
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House
      { lat: -8.519192, lng: 115.260694 }, // Małpi Gaj (Monkey Forest)
      { lat: -8.532338, lng: 115.332851 }, // Wodospad Kanto Lampo
      { lat: -8.431563, lng: 115.279346 }, // Tarasy ryżowe Tegallalang
      { lat: -8.493976, lng: 115.255625 }, // Campuhan Ridge Walk
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House
    ],
  },
  // Wycieczka na Wulkan Batur i gorące źródła
  {
    id: "bali-11-batur-trip",
    typ: "n",
    path: [
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House
      { lat: -8.404518, lng: 115.321695 }, // Bali Cat Poo Chino (Tampaksiring)
      { lat: -8.2845, lng: 115.3585 }, // Penelokan (Kintamani)
      { lat: -8.239323, lng: 115.377451 }, // Gunung Batur
      { lat: -8.251129, lng: 115.400206 }, // Gorące źródła Batur (Toya Bungkah)
      { lat: -8.3545, lng: 115.3285 }, // Powrót przez Sebatu
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House
    ],
  },
  // Wycieczka na Północ Bali (Jatiluwih, Ulun Danu, Handara, Buyan, Sekumpul)
  {
    id: "bali-12-north-bali-trip",
    typ: "n",
    path: [
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House
      { lat: -8.4585, lng: 115.1845 }, // Marga / Mengwi
      { lat: -8.367122, lng: 115.131399 }, // Jatiluwih
      { lat: -8.274958, lng: 115.166823 }, // Świątynia Ulun Danu Beratan
      { lat: -8.252824, lng: 115.158275 }, // Brama Handara
      { lat: -8.236898, lng: 115.136446 }, // Punkt widokowy Jezioro Buyan
      { lat: -8.177351, lng: 115.182625 }, // Wodospady Sekumpul
      { lat: -8.3245, lng: 115.1785 }, // Powrót przez Baturiti
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House
    ],
  },
  // Transfer Ubud → Legian (Kuta) → GWK → Lotnisko DPS
  {
    id: "bali-13-ubud-kuta-gwk-dps",
    typ: "n",
    path: [
      { lat: -8.521912, lng: 115.263096 }, // Eka Bali Guest House (Ubud)
      { lat: -8.6185, lng: 115.2245 }, // Batubulan / Denpasar
      { lat: -8.708677, lng: 115.170961 }, // Kost Melasti Legian (Kuta)
      { lat: -8.7785, lng: 115.1745 }, // Jimbaran (Uluwatu St)
      { lat: -8.809953, lng: 115.167983 }, // Garuda Wisnu Kencana (GWK)
      { lat: -8.745633, lng: 115.168307 }, // DPS Lotnisko Ngurah Rai
    ],
  },

  // ==========================================
  // 5. KUALA LUMPUR (04–05 paź. 2025)
  // ==========================================
  // Transfer kolejowy KLIA Ekspres: KUL → KL Sentral → KLCC
  {
    id: "bali-14-kul-klcc-train",
    typ: "l",
    path: [
      { lat: 2.743373, lng: 101.701633 }, // KUL Kuala Lumpur International Airport
      { lat: 2.8185, lng: 101.7345 }, // Salak Tinggi
      { lat: 2.9315, lng: 101.6715 }, // Putrajaya & Cyberjaya
      { lat: 3.0745, lng: 101.6585 }, // Bandar Tasik Selatan
      { lat: 3.1342, lng: 101.6865 }, // KL Sentral
      { lat: 3.159362, lng: 101.713391 }, // KLCC (Kelana Jaya Line)
      { lat: 3.161124, lng: 101.700345 }, // The Luxe By Infinitum KLCC
    ],
  },
  // Zwiedzanie Kuala Lumpur (Thean Hou, Chinatown, Batu Caves, Petronas)
  {
    id: "bali-15-kl-city-sightseeing",
    typ: "l",
    path: [
      { lat: 3.161124, lng: 101.700345 }, // The Luxe By Infinitum KLCC
      { lat: 3.122135, lng: 101.687668 }, // Świątynia Thean Hou
      { lat: 3.145856, lng: 101.695408 }, // Chinatown / Pasar Seni
      { lat: 3.1845, lng: 101.6915 }, // Sentul (KTM Komuter)
      { lat: 3.238129, lng: 101.684074 }, // Batu Caves
      { lat: 3.157966, lng: 101.712081 }, // Petronas Twin Towers / KLCC
      { lat: 3.161124, lng: 101.700345 }, // The Luxe By Infinitum KLCC
    ],
  },
  // Powrót na lotnisko KUL
  {
    id: "bali-16-klcc-kul-train",
    typ: "l",
    path: [
      { lat: 3.161124, lng: 101.700345 }, // The Luxe By Infinitum KLCC
      { lat: 3.1342, lng: 101.6865 }, // KL Sentral
      { lat: 2.9315, lng: 101.6715 }, // Putrajaya
      { lat: 2.743373, lng: 101.701633 }, // KUL Kuala Lumpur International Airport
    ],
  },

  // ==========================================
  // 6. DOHA / KATAR (06 paź. 2025)
  // ==========================================
  // Transfer z lotniska DOH do Premier Inn i zwiedzanie Doha (Souq Waqif, Katara, The Pearl)
  {
    id: "bali-17-doha-sightseeing",
    typ: "l",
    path: [
      { lat: 25.271518, lng: 51.600731 }, // DOH Hamad International Airport
      { lat: 25.281828, lng: 51.550442 }, // Premier Inn Doha (National Museum)
      { lat: 25.288206, lng: 51.532883 }, // Souq Waqif (Gold Line)
      { lat: 25.2855, lng: 51.5285 }, // Msheireb (przesiadka na Red Line)
      { lat: 25.3245, lng: 51.5295 }, // West Bay / DECC
      { lat: 25.360074, lng: 51.525174 }, // Katara Cultural Village
      { lat: 25.389679, lng: 51.531605 }, // Katara Towers (Lusail Marina)
      { lat: 25.369269, lng: 51.551325 }, // The Pearl-Qatar
      { lat: 25.271518, lng: 51.600731 }, // Powrót na lotnisko DOH
    ],
  },
  {
    id: "torp-oslo-train",
    typ: "l",
    path: [
      { lat: 59.176836, lng: 10.217294 }, // Lotnisko Sandefjord Torp (terminal)
      { lat: 59.1724, lng: 10.2465 }, // Torp stasjon (peron kolejowy)
      { lat: 59.2215, lng: 10.3245 }, // Stokke
      { lat: 59.2692, lng: 10.4055 }, // Tønsberg
      { lat: 59.3245, lng: 10.4285 }, // Barkåker
      { lat: 59.3885, lng: 10.4112 }, // Skoppum (Horten)
      { lat: 59.4885, lng: 10.3125 }, // Holmestrand
      { lat: 59.5845, lng: 10.2545 }, // Sande
      { lat: 59.7428, lng: 10.2045 }, // Drammen
      { lat: 59.7545, lng: 10.2685 }, // Brakerøya / Lier (Tunel Lieråsen)
      { lat: 59.8335, lng: 10.4345 }, // Asker
      { lat: 59.8912, lng: 10.5215 }, // Sandvika
      { lat: 59.9135, lng: 10.6345 }, // Lysaker
      { lat: 59.9215, lng: 10.6785 }, // Skøyen
      { lat: 59.9145, lng: 10.7285 }, // Nationaltheatret (tunel Oslotunnelen)
      { lat: 59.9112, lng: 10.7525 }, // Oslo S (Oslo Sentralstasjon)
    ],
  },
  // 1. Koleje Śląskie (S5): Katowice → Węgierska Górka
  {
    id: "ks-katowice-wegierska-gorka",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2215, lng: 18.9721 }, // Katowice Ligota
      { lat: 50.1815, lng: 18.9785 }, // Katowice Piotrowice
      { lat: 50.1235, lng: 18.9882 }, // Tychy
      { lat: 50.0628, lng: 18.9389 }, // Kobiór
      { lat: 49.9781, lng: 18.9482 }, // Pszczyna
      { lat: 49.9466, lng: 18.9715 }, // Goczałkowice-Zdrój
      { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
      { lat: 49.8226, lng: 19.058 }, // Bielsko-Biała Główna
      { lat: 49.7745, lng: 19.0845 }, // Wilkowice Bystra
      { lat: 49.7385, lng: 19.1445 }, // Łodygowice
      { lat: 49.6846, lng: 19.1872 }, // Żywiec
      { lat: 49.6445, lng: 19.1445 }, // Radziechowy Wieprz
      { lat: 49.6245, lng: 19.1245 }, // Cięcina
      { lat: 49.607, lng: 19.1164 }, // Węgierska Górka
    ],
  },

  // 2. Koleje Śląskie (S58 / S61): Katowice → Cieszyn
  {
    id: "ks-katowice-cieszyn",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2215, lng: 18.9721 }, // Katowice Ligota
      { lat: 50.1815, lng: 18.9785 }, // Katowice Piotrowice
      { lat: 50.1235, lng: 18.9882 }, // Tychy
      { lat: 50.0628, lng: 18.9389 }, // Kobiór
      { lat: 49.9781, lng: 18.9482 }, // Pszczyna
      { lat: 49.9466, lng: 18.9715 }, // Goczałkowice-Zdrój
      { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
      { lat: 49.8985, lng: 18.8545 }, // Zabrzeg
      { lat: 49.8915, lng: 18.7545 }, // Chybie
      { lat: 49.8545, lng: 18.7345 }, // Pierściec
      { lat: 49.8015, lng: 18.7927 }, // Skoczów
      { lat: 49.7645, lng: 18.7345 }, // Goleszów
      { lat: 49.7485, lng: 18.6845 }, // Bażanowice
      { lat: 49.7493, lng: 18.6374 }, // Cieszyn
    ],
  },

  // 3. Koleje Śląskie (S6): Katowice → Wisła (Wisła Uzdrowisko / Głębce)
  {
    id: "ks-katowice-wisla",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2215, lng: 18.9721 }, // Katowice Ligota
      { lat: 50.1656, lng: 18.9039 }, // Mikołów
      { lat: 50.1517, lng: 18.8439 }, // Łaziska Górne
      { lat: 50.1285, lng: 18.7685 }, // Orzesze
      { lat: 50.0985, lng: 18.7145 }, // Orzesze Jaśkowice
      { lat: 50.0453, lng: 18.6991 }, // Żory
      { lat: 49.9685, lng: 18.7245 }, // Warszowice
      { lat: 49.9345, lng: 18.7385 }, // Pawłowice Śląskie
      { lat: 49.8915, lng: 18.7545 }, // Chybie
      { lat: 49.8545, lng: 18.7345 }, // Pierściec
      { lat: 49.8015, lng: 18.7927 }, // Skoczów
      { lat: 49.7645, lng: 18.7345 }, // Goleszów
      { lat: 49.7179, lng: 18.8097 }, // Ustroń
      { lat: 49.6885, lng: 18.8385 }, // Ustroń Polana
      { lat: 49.6545, lng: 18.8585 }, // Wisła Uzdrowisko
      { lat: 49.6345, lng: 18.8845 }, // Wisła Głębce
    ],
  },

  // 4. Koleje Śląskie (S31): Katowice → Zator (Energylandia)
  {
    id: "ks-katowice-zator",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2575, lng: 19.0628 }, // Katowice Zawodzie
      { lat: 50.2412, lng: 19.1425 }, // Mysłowice
      { lat: 50.1685, lng: 19.1745 }, // Imielin
      { lat: 50.1073, lng: 19.1953 }, // Chełm Śląski
      { lat: 50.0685, lng: 19.2245 }, // Nowy Bieruń
      { lat: 50.0344, lng: 19.2097 }, // Oświęcim
      { lat: 50.0145, lng: 19.2785 }, // Dwory
      { lat: 49.9945, lng: 19.3385 }, // Przeciszów
      { lat: 49.9985, lng: 19.4185 }, // Zator Park Rozrywki (Energylandia)
      { lat: 49.9952, lng: 19.4298 }, // Zator
    ],
  },

  // 5. Autobus: Katowice → Żory (DK81 "Wiślanka")
  {
    id: "bus-katowice-zory",
    typ: "n",
    path: [
      { lat: 50.2589, lng: 19.0152 }, // Katowice (Sądowa / Dworzec)
      { lat: 50.2245, lng: 18.9945 }, // Katowice Brynów (ul. Kościuszki)
      { lat: 50.1845, lng: 18.9745 }, // Katowice Piotrowice (DK81)
      { lat: 50.1585, lng: 18.9185 }, // Mikołów (węzeł DK81 / DK44)
      { lat: 50.1285, lng: 18.8545 }, // Łaziska Górne (DK81)
      { lat: 50.0945, lng: 18.7885 }, // Orzesze Gardawice (DK81)
      { lat: 50.0645, lng: 18.7385 }, // Orzesze Woszczyce (DK81)
      { lat: 50.0453, lng: 18.6991 }, // Żory (Centrum / Dworzec)
    ],
  },
  {
    id: "pkp-tczew-bydgoszcz-poznan-opole-katowice",
    typ: "l",
    path: [
      { lat: 54.0942, lng: 18.7745 }, // Tczew
      { lat: 53.9633, lng: 18.5261 }, // Starogard Gdański (wariant lub linia 131 przez Smętowo)
      { lat: 53.7845, lng: 18.6445 }, // Smętowo (linia 131)
      { lat: 53.6545, lng: 18.5645 }, // Warlubie
      { lat: 53.4945, lng: 18.4345 }, // Laskowice Pomorskie
      { lat: 53.3645, lng: 18.2745 }, // Terespol Pomorski
      { lat: 53.1338, lng: 17.9912 }, // Bydgoszcz Główna
      { lat: 53.0145, lng: 18.1245 }, // Solec Kujawski
      { lat: 52.7945, lng: 18.2545 }, // Inowrocław
      { lat: 52.6545, lng: 17.9545 }, // Mogilno
      { lat: 52.5345, lng: 17.5945 }, // Gniezno
      { lat: 52.4245, lng: 17.3245 }, // Pobiedziska
      { lat: 52.4018, lng: 16.9118 }, // Poznań Główny
      { lat: 52.2645, lng: 16.8445 }, // Mosina
      { lat: 52.1245, lng: 16.7145 }, // Kościan
      { lat: 51.8445, lng: 16.5715 }, // Leszno
      { lat: 51.6145, lng: 16.8545 }, // Rawicz
      { lat: 51.4645, lng: 16.9045 }, // Żmigród
      { lat: 51.2845, lng: 16.9145 }, // Oborniki Śląskie
      { lat: 51.0985, lng: 17.0365 }, // Wrocław Główny
      { lat: 50.9445, lng: 17.2945 }, // Oława
      { lat: 50.8585, lng: 17.4645 }, // Brzeg
      { lat: 50.7445, lng: 17.6645 }, // Lewin Brzeski
      { lat: 50.6628, lng: 17.9265 }, // Opole Główne
      { lat: 50.5645, lng: 18.1345 }, // Gogolin
      { lat: 50.5145, lng: 18.2945 }, // Strzelce Opolskie
      { lat: 50.4045, lng: 18.4645 }, // Toszek
      { lat: 50.3019, lng: 18.6789 }, // Gliwice
      { lat: 50.2998, lng: 18.7841 }, // Zabrze
      { lat: 50.2991, lng: 18.8712 }, // Ruda Chebzie
      { lat: 50.2856, lng: 18.9187 }, // Świętochłowice
      { lat: 50.2648, lng: 18.9473 }, // Chorzów Batory
      { lat: 50.2577, lng: 19.0173 }, // Katowice
    ],
  },
  {
    id: "sicily-01-cta-catania-transfer",
    typ: "n",
    path: [
      { lat: 37.466681, lng: 15.064284 }, // CTA Aeroporto di Catania-Fontanarossa
      { lat: 37.4845, lng: 15.0785 }, // Via Giuseppe Garibaldi / Porto di Catania
      { lat: 37.4985, lng: 15.0885 }, // Piazza Borsellino
      { lat: 37.506068, lng: 15.092682 }, // Loft Home Sweet Home
    ],
  },

  // 2. Wycieczka autobusem: Katania → Taormina → Castelmola (26 lut. 2024)
  {
    id: "sicily-02-catania-taormina-castelmola",
    typ: "n",
    path: [
      { lat: 37.506068, lng: 15.092682 }, // Loft Home Sweet Home / Stazione Catania Centrale
      { lat: 37.5445, lng: 15.1185 }, // San Gregorio di Catania (wjazd na autostradę A18)
      { lat: 37.6145, lng: 15.1545 }, // Acireale (A18)
      { lat: 37.7245, lng: 15.1985 }, // Giarre (A18)
      { lat: 37.7845, lng: 15.2245 }, // Fiumefreddo di Sicilia (A18)
      { lat: 37.8245, lng: 15.2645 }, // Giardini-Naxos (zjazd z A18)
      { lat: 37.851635, lng: 15.285893 }, // Taormina (Terminal Bus / Isola Bella)
      { lat: 37.858302, lng: 15.277439 }, // Castelmola (droga SP10)
    ],
  },

  // 3. Wycieczka autobusem AST: Katania → Nicolosi → Etna / Rifugio Sapienza (27 lut. 2024)
  {
    id: "sicily-03-catania-etna",
    typ: "n",
    path: [
      { lat: 37.506068, lng: 15.092682 }, // Katania (Stazione Centrale / Piazza Giovanni XXIII)
      { lat: 37.511401, lng: 15.083375 }, // Giardino Bellini (Via Etnea)
      { lat: 37.5485, lng: 15.0745 }, // Gravina di Catania (SP10)
      { lat: 37.5785, lng: 15.0545 }, // Mascalucia
      { lat: 37.618101, lng: 15.023126 }, // Nicolosi (SP92)
      { lat: 37.6585, lng: 15.0085 }, // Serra La Nave / zbocza Etny (SP92)
      { lat: 37.700563, lng: 14.998417 }, // Etna – Rifugio Sapienza
    ],
  },

  // 4. Przejazd po Katanii: Centrum → Lasek i Plaża La Plaia (28 lut. 2024)
  {
    id: "sicily-04-catania-plaia",
    typ: "n",
    path: [
      { lat: 37.506068, lng: 15.092682 }, // Loft Home Sweet Home
      { lat: 37.503999, lng: 15.086962 }, // Historyczne centrum Katanii (Piazza Duomo)
      { lat: 37.4915, lng: 15.0875 }, // Faro Biscari / Viale Kennedy
      { lat: 37.484763, lng: 15.086397 }, // Plaża Spiaggia della Plaia
      { lat: 37.478483, lng: 15.081949 }, // Lasek Boschetto della Plaia
    ],
  },
  {
    id: "split-01-spu-kastel-luksic",
    typ: "n",
    path: [
      { lat: 43.536767, lng: 16.299004 }, // SPU Zračna luka Split
      { lat: 43.546757, lng: 16.328936 }, // Kaštel Štafilić (Cesta dr. Franje Tuđmana)
      { lat: 43.551814, lng: 16.337627 }, // Kaštel Novi
      { lat: 43.549781, lng: 16.344235 }, // Kaštel Stari
      { lat: 43.550973, lng: 16.356347 }, // Kaštel Lukšić
      { lat: 43.554197, lng: 16.358631 }, // Villa Comfort
    ],
  },

  // 2. Autobus nr 37: Kaštel Lukšić → Trogir (20 lip. 2026)
  {
    id: "split-02-kastel-luksic-trogir-bus",
    typ: "n",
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
    path: [
      { lat: 43.507825, lng: 16.438231 }, // Split (Riva / Dworzec)
      { lat: 43.5385, lng: 16.4685 }, // Solin (D8)
      { lat: 43.546971, lng: 16.427788 }, // Kaštel Sućurac (D8)
      { lat: 43.554197, lng: 16.358631 }, // Kaštel Lukšić (odbiór bagaży z Villa Comfort)
      { lat: 43.546757, lng: 16.328936 }, // Kaštel Štafilić
      { lat: 43.536767, lng: 16.299004 }, // SPU Zračna luka Split
    ],
  },
  {
    id: "mru-01-madrid-metro",
    typ: "l",
    path: [
      { lat: 40.492736, lng: -3.563839 }, // MAD Aeropuerto Adolfo Suárez Madrid-Barajas (Linia 8)
      { lat: 40.4665, lng: -3.6145 }, // Feria de Madrid / Mar de Cristal (Linia 8 → Linia 4)
      { lat: 40.43732, lng: -3.642415 }, // Min Hostel Capsules (okolice Ventas / Arturo Soria)
      { lat: 40.4245, lng: -3.6685 }, // Goya (Linia 2)
      { lat: 40.415389, lng: -3.68353 }, // Parque de El Retiro
      { lat: 40.418815, lng: -3.703784 }, // Centro (Sol / Plaza Mayor)
      { lat: 40.434477, lng: -3.71902 }, // Moncloa (Linia 3)
      { lat: 40.4465, lng: -3.6915 }, // Nuevos Ministerios (przesiadka na Linię 8)
      { lat: 40.492736, lng: -3.563839 }, // Powrót na lotnisko MAD
    ],
  },

  // ==========================================
  // 2. MAURITIUS – ZACHÓD I POŁUDNIE (28 wrz. – 02 paź. 2026)
  // ==========================================
  // Transfer z lotniska MRU → The Paramount (Flic en Flac) (28 wrz. 2026)
  {
    id: "mru-02-airport-flic-en-flac",
    typ: "n",
    path: [
      { lat: -20.43071, lng: 57.679108 }, // MRU Sir Seewoosagur Ramgoolam Airport
      { lat: -20.4145, lng: 57.5845 }, // Nouvelle France (M1)
      { lat: -20.3245, lng: 57.4985 }, // Curepipe / Phoenix (M1)
      { lat: -20.2671, lng: 57.4761 }, // Quatre Bornes (B2 / A3)
      { lat: -20.30498, lng: 57.440604 }, // Trois Mamelles (B2)
      { lat: -20.288799, lng: 57.363213 }, // Flic en Flac
      { lat: -20.27741, lng: 57.3751 }, // The Paramount
    ],
  },

  // Wycieczka samochodem: Flic en Flac → Le Morne Brabant → La Prairie (29 wrz. 2026)
  {
    id: "mru-03-le-morne-trip",
    typ: "n",
    path: [
      { lat: -20.27741, lng: 57.3751 }, // The Paramount (Flic en Flac)
      { lat: -20.335959, lng: 57.373654 }, // Tamarin (B9)
      { lat: -20.3617, lng: 57.3728 }, // Grande Rivière Noire (B9)
      { lat: -20.4284, lng: 57.3592 }, // La Gaulette (B9)
      { lat: -20.45147, lng: 57.312739 }, // Plaża Le Morne
      { lat: -20.452125, lng: 57.324657 }, // Góra Le Morne Brabant
      { lat: -20.483012, lng: 57.353716 }, // Plaża La Prairie
      { lat: -20.27741, lng: 57.3751 }, // Powrót do The Paramount
    ],
  },

  // Wycieczka samochodem na Południe i Black River Gorges (30 wrz. 2026)
  {
    id: "mru-04-south-black-river-trip",
    typ: "n",
    path: [
      { lat: -20.27741, lng: 57.3751 }, // The Paramount (Flic en Flac)
      { lat: -20.425017, lng: 57.391269 }, // Chamarel (Seven Coloured Earths & Wodospad)
      { lat: -20.418185, lng: 57.492077 }, // Grand Bassin (Ganga Talao)
      { lat: -20.43252, lng: 57.45694 }, // Wodospad Alexandra
      { lat: -20.485279, lng: 57.371538 }, // Macondé / Baie du Cap
      { lat: -20.503967, lng: 57.412576 }, // Bel Ombre (B9)
      { lat: -20.509228, lng: 57.466005 }, // Plaża St. Felix (B9)
      { lat: -20.524421, lng: 57.532203 }, // Gris Gris (Souillac)
      { lat: -20.500738, lng: 57.516257 }, // Wodospad Rochester
      { lat: -20.27741, lng: 57.3751 }, // Powrót do The Paramount
    ],
  },

  // Wycieczka samochodem: Black River Peak & La Preneuse / Tamarin (01 paź. 2026)
  {
    id: "mru-05-black-river-peak-trip",
    typ: "n",
    path: [
      { lat: -20.27741, lng: 57.3751 }, // The Paramount (Flic en Flac)
      { lat: -20.335959, lng: 57.373654 }, // Tamarin
      { lat: -20.372205, lng: 57.359588 }, // La Preneuse / Punkt widokowy na Le Morne
      { lat: -20.418198, lng: 57.430019 }, // Black River Peak (Piton de la Petite Rivière Noire)
      { lat: -20.27741, lng: 57.3751 }, // Powrót do The Paramount
    ],
  },

  // ==========================================
  // 3. ÎLE AUX CERFS & PRZEJAZD NA PÓŁNOC (02 paź. 2026)
  // ==========================================
  // Przejazd samochodem: Flic en Flac → Pointe Maurice (Trou d'Eau Douce) → Grand Baie
  {
    id: "mru-06-flic-ile-aux-cerfs-grand-baie",
    typ: "n",
    path: [
      { lat: -20.27741, lng: 57.3751 }, // The Paramount (Flic en Flac)
      { lat: -20.2671, lng: 57.4761 }, // Quatre Bornes
      { lat: -20.2198, lng: 57.5025 }, // Moka / Saint Pierre (A7)
      { lat: -20.2027, lng: 57.7278 }, // Central Flacq (B9)
      { lat: -20.2432, lng: 57.7838 }, // Trou d'Eau Douce
      { lat: -20.2745, lng: 57.7895 }, // Pointe Maurice (przystań)
      { lat: -20.2027, lng: 57.7278 }, // Central Flacq (wyjazd na północ)
      { lat: -20.0845, lng: 57.6845 }, // Rivière du Rempart (B11)
      { lat: -20.01511, lng: 57.583435 }, // Grand Baie View Appart
    ],
  },
  // Przeprawa łodzią: Pointe Maurice ↔ Île aux Cerfs
  {
    id: "mru-07-ferry-ile-aux-cerfs",
    typ: "d",
    path: [
      { lat: -20.2745, lng: 57.7895 }, // Pointe Maurice
      { lat: -20.27234, lng: 57.803991 }, // Île aux Cerfs
    ],
  },

  // ==========================================
  // 4. PÓŁNOC MAURITIUSA & PRZEJAZD DO MAHÉBOURG (03–08 paź. 2026)
  // ==========================================
  // Wycieczka samochodem: Grand Baie → Port Louis → Le Pouce (03 paź. 2026)
  {
    id: "mru-08-grand-baie-le-pouce-port-louis",
    typ: "n",
    path: [
      { lat: -20.01511, lng: 57.583435 }, // Grand Baie View Appart
      { lat: -20.1044, lng: 57.5803 }, // Pamplemousses (M2)
      { lat: -20.161204, lng: 57.50141 }, // Port Louis (Le Caudan / Chinatown)
      { lat: -20.194234, lng: 57.522179 }, // Le Pouce (szlak od strony Moka / Petit Verger)
      { lat: -20.01511, lng: 57.583435 }, // Powrót do Grand Baie View Appart
    ],
  },

  // Autobus: Grand Baie → Bain Boeuf → Cap Malheureux (05 paź. 2026)
  {
    id: "mru-09-grand-baie-cap-malheureux-bus",
    typ: "n",
    path: [
      { lat: -20.01511, lng: 57.583435 }, // Grand Baie View Appart
      { lat: -19.995804, lng: 57.587714 }, // Pereybere (B13)
      { lat: -19.986063, lng: 57.605575 }, // Bain Boeuf (B13)
      { lat: -19.986337, lng: 57.622253 }, // Cap Malheureux
    ],
  },

  // Autobus: Grand Baie → Ogród Botaniczny Pamplemousses (06 paź. 2026)
  {
    id: "mru-10-grand-baie-pamplemousses-bus",
    typ: "n",
    path: [
      { lat: -20.01511, lng: 57.583435 }, // Grand Baie View Appart
      { lat: -20.0545, lng: 57.5815 }, // Fond du Sac / Vale (B11)
      { lat: -20.104414, lng: 57.580338 }, // Ogród Botaniczny w Pamplemousses
    ],
  },

  // Wycieczka autobusem do Trou-aux-Biches + przejazd autobusem z Grand Baie do Mahébourg (07 paź. 2026)
  {
    id: "mru-11-grand-baie-trou-aux-biches-bus",
    typ: "n",
    path: [
      { lat: -20.01511, lng: 57.583435 }, // Grand Baie View Appart
      { lat: -20.036961, lng: 57.548335 }, // Trou-aux-Biches (B38)
      { lat: -20.01511, lng: 57.583435 }, // Grand Baie
    ],
  },
  {
    id: "mru-12-grand-baie-mahebourg-bus",
    typ: "n",
    path: [
      { lat: -20.01511, lng: 57.583435 }, // Grand Baie
      { lat: -20.1044, lng: 57.5803 }, // Pamplemousses (M2)
      { lat: -20.161204, lng: 57.50141 }, // Port Louis (Victoria Urban Terminal)
      { lat: -20.2671, lng: 57.4761 }, // Quatre Bornes (M1)
      { lat: -20.3245, lng: 57.4985 }, // Curepipe (M1)
      { lat: -20.4145, lng: 57.5845 }, // Nouvelle France (M1)
      { lat: -20.423801, lng: 57.697728 }, // Bo'Valon Mall
      { lat: -20.411451, lng: 57.710688 }, // Hotel Orient Guesthouse Auberge (Mahébourg)
    ],
  },

  // Transfer z Mahébourg na lotnisko MRU (08 paź. 2026)
  {
    id: "mru-13-mahebourg-mru-airport",
    typ: "n",
    path: [
      { lat: -20.411451, lng: 57.710688 }, // Hotel Orient Guesthouse Auberge
      { lat: -20.423801, lng: 57.697728 }, // Bo'Valon Mall
      { lat: -20.43071, lng: 57.679108 }, // MRU Sir Seewoosagur Ramgoolam Airport
    ],
  },

  // Wiedeń (Lotnisko VIE ↔ Schloss Belvedere / Wien Hbf) oraz pociąg Wiedeń → Katowice (10 paź. 2026)
  {
    id: "mru-15-vienna-katowice-train",
    typ: "l",
    path: [
      { lat: 48.118951, lng: 16.566126 }, // VIE Flughafen Wien-Schwechat (Railjet)
      { lat: 48.191554, lng: 16.380932 }, // Schloss Belvedere / Quartier Belvedere
      { lat: 48.192235, lng: 16.376597 }, // Wien Hauptbahnhof
      { lat: 48.7544, lng: 16.8851 }, // Břeclav
      { lat: 49.4521, lng: 17.4412 }, // Přerov
      { lat: 49.8224, lng: 18.2683 }, // Ostrava hl.n.
      { lat: 49.9042, lng: 18.4215 }, // Bohumín
      { lat: 49.9032, lng: 18.9891 }, // Czechowice-Dziedzice
      { lat: 49.9781, lng: 18.9482 }, // Pszczyna
      { lat: 50.1235, lng: 18.9882 }, // Tychy
      { lat: 50.259712, lng: 19.01754 }, // Katowice Dworzec PKP
    ],
  },
  {
    id: "madeira-01-fnc-funchal-transfer",
    typ: "n",
    path: [
      { lat: 32.697667, lng: -16.774107 }, // FNC Aeroporto Internacional da Madeira
      { lat: 32.6685, lng: -16.8145 }, // Santa Cruz / Gaula (VR1)
      { lat: 32.6485, lng: -16.8545 }, // Caniço (VR1)
      { lat: 32.6545, lng: -16.9085 }, // Funchal – tunel VR1
      { lat: 32.6445, lng: -16.9385 }, // Santo António / zjazd na Ajuda (VR1)
      { lat: 32.636701, lng: -16.941952 }, // Jardins d'Ajuda
    ],
  },

  // 2. Wycieczka samochodem: Północ Madery (27 sie. 2023)
  // Funchal → São Vicente → Seixal → Porto Moniz → Fanal → Guindaste → Funchal
  {
    id: "madeira-02-north-trip",
    typ: "n",
    path: [
      { lat: 32.636701, lng: -16.941952 }, // Jardins d'Ajuda (Funchal)
      { lat: 32.6685, lng: -17.0485 }, // Ribeira Brava (VR1 / wjazd na VE4)
      { lat: 32.7345, lng: -17.0285 }, // Serra de Água / Encumeada (VE4)
      { lat: 32.808559, lng: -17.049511 }, // São Vicente
      { lat: 32.822931, lng: -17.103589 }, // Seixal (VE2)
      { lat: 32.8469, lng: -17.1525 }, // Ribeira da Janela (VE2)
      { lat: 32.867366, lng: -17.166557 }, // Porto Moniz
      { lat: 32.810011, lng: -17.144285 }, // Floresta do Fanal (ER209)
      { lat: 32.7745, lng: -17.0945 }, // Paul da Serra (ER110 / ER209)
      { lat: 32.808559, lng: -17.049511 }, // São Vicente (powrót na północne wybrzeże)
      { lat: 32.8185, lng: -16.9645 }, // Ponta Delgada / Boaventura (VE1)
      { lat: 32.8053, lng: -16.8825 }, // Santana (VE1)
      { lat: 32.794304, lng: -16.849346 }, // Miradouro do Guindaste (Faial)
      { lat: 32.7485, lng: -16.8245 }, // Porto da Cruz / tunel na Machico (VE1)
      { lat: 32.7186, lng: -16.7661 }, // Machico (wjazd na VR1)
      { lat: 32.636701, lng: -16.941952 }, // Powrót do Jardins d'Ajuda
    ],
  },

  // 3. Wycieczka samochodem: Południe Madery i Pico do Facho (28 sie. 2023)
  // Funchal → Câmara de Lobos → Cabo Girão → Cascata dos Anjos → Calheta → Ponta do Pargo → Pico do Facho → Funchal
  {
    id: "madeira-03-south-trip",
    typ: "n",
    path: [
      { lat: 32.636701, lng: -16.941952 }, // Jardins d'Ajuda
      { lat: 32.650391, lng: -16.916667 }, // Funchal centrum
      { lat: 32.648409, lng: -16.975215 }, // Câmara de Lobos
      { lat: 32.655524, lng: -17.004255 }, // Cabo Girão
      { lat: 32.6685, lng: -17.0585 }, // Ribeira Brava (VE3)
      { lat: 32.692013, lng: -17.115075 }, // Cascata dos Anjos (Ponta do Sol)
      { lat: 32.720641, lng: -17.178301 }, // Plaża Calheta (VE3)
      { lat: 32.7645, lng: -17.2245 }, // Fajã da Ovelha (VE3)
      { lat: 32.814028, lng: -17.262596 }, // Ponta do Pargo
      { lat: 32.720641, lng: -17.178301 }, // Powrót ekspresówką VE3 / VR1
      { lat: 32.7186, lng: -16.7661 }, // Machico
      { lat: 32.723851, lng: -16.758707 }, // Miradouro do Pico do Facho
      { lat: 32.636701, lng: -16.941952 }, // Powrót do Jardins d'Ajuda
    ],
  },

  // 4. Wycieczka samochodem: Pico do Arieiro i Cristo Rei (29 sie. 2023)
  {
    id: "madeira-04-pico-arieiro-cristo-rei",
    typ: "n",
    path: [
      { lat: 32.636701, lng: -16.941952 }, // Jardins d'Ajuda
      { lat: 32.6745, lng: -16.9085 }, // Monte / Terreiro da Luta (ER103)
      { lat: 32.7085, lng: -16.8985 }, // Poiso (ER202)
      { lat: 32.735754, lng: -16.929039 }, // Pico do Arieiro
      { lat: 32.7085, lng: -16.8985 }, // Poiso (zjazd na południe)
      { lat: 32.6685, lng: -16.8645 }, // Camacha / Caniço
      { lat: 32.638663, lng: -16.850736 }, // Cristo Rei (Garajau)
      { lat: 32.636701, lng: -16.941952 }, // Powrót do Jardins d'Ajuda
    ],
  },

  // 5. Prom Lobo Marinho: Funchal Marina ↔ Port Porto Santo (31 sie. 2023)
  {
    id: "madeira-05-ferry-porto-santo",
    typ: "d",
    path: [
      { lat: 32.645764, lng: -16.910134 }, // Marina w Funchal (Terminal promowy)
      { lat: 32.7345, lng: -16.6545 }, // Opłynięcie Przylądka św. Wawrzyńca
      { lat: 32.9145, lng: -16.4745 }, // Atlantyk (trasa promowa)
      { lat: 33.060331, lng: -16.310449 }, // Port Porto Santo
    ],
  },

  // 6. Objazd wyspy Porto Santo (31 sie. 2023)
  {
    id: "madeira-06-porto-santo-tour",
    typ: "n",
    path: [
      { lat: 33.060331, lng: -16.310449 }, // Port Porto Santo
      { lat: 33.059425, lng: -16.335153 }, // Vila Baleira
      { lat: 33.024826, lng: -16.379973 }, // Ponta da Calheta
      { lat: 33.041373, lng: -16.395747 }, // Miradouro do Furado Norte
      { lat: 33.086645, lng: -16.338182 }, // Camacha
      { lat: 33.084574, lng: -16.300598 }, // Okolice Pico Branco
      { lat: 33.060331, lng: -16.310449 }, // Powrót do Portu Porto Santo
    ],
  },

  // 7. Autobus SAM nr 113: Funchal → Przylądek św. Wawrzyńca (Ponta de São Lourenço) (01 wrz. 2023)
  {
    id: "madeira-07-funchal-sao-lourenco-bus",
    typ: "n",
    path: [
      { lat: 32.636701, lng: -16.941952 }, // Jardins d'Ajuda
      { lat: 32.647658, lng: -16.915792 }, // CAM Funchal (Avenida do Mar)
      { lat: 32.6485, lng: -16.8545 }, // Caniço (VR1)
      { lat: 32.697667, lng: -16.774107 }, // Santa Cruz / Lotnisko (VR1)
      { lat: 32.7186, lng: -16.7661 }, // Machico (ER109)
      { lat: 32.7422, lng: -16.7389 }, // Caniçal (ER109)
      { lat: 32.743361, lng: -16.701101 }, // Baía d'Abra / Przylądek św. Wawrzyńca (pętla busa)
    ],
  },
  // 1. Transfer: Lotnisko Marsa Alam (RMF) → TH Blue Lagoon
  {
    id: "egypt-01-rmf-th-blue-lagoon",
    typ: "n",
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
  // 1. Samochód: Sosnowiec → Orebić (przez Czechy, Austrię, Słowenię, Chorwację i Most Pelješki)
  {
    id: "car-sosnowiec-orebic",
    typ: "n",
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
    typ: "n",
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
    typ: "n",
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
    typ: "n",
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
  // 1. Pociąg: Katowice → Tarnów → Łowczówek Pleśna
  {
    id: "pkp-katowice-tarnow-lowczowek-plesna",
    typ: "l",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2412, lng: 19.1425 }, // Mysłowice
      { lat: 50.2645, lng: 19.2612 }, // Jaworzno Szczakowa
      { lat: 50.1685, lng: 19.4542 }, // Trzebinia
      { lat: 50.1385, lng: 19.6342 }, // Krzeszowice
      { lat: 50.1145, lng: 19.7985 }, // Zabierzów
      { lat: 50.0685, lng: 19.9475 }, // Kraków Główny
      { lat: 50.0365, lng: 20.0045 }, // Kraków Płaszów (linia 91)
      { lat: 50.0145, lng: 20.1345 }, // Podłęże
      { lat: 49.9785, lng: 20.4285 }, // Bochnia
      { lat: 49.9785, lng: 20.6085 }, // Brzesko Okocim
      { lat: 49.9985, lng: 20.8245 }, // Bogumiłowice
      { lat: 50.0055, lng: 20.9745 }, // Tarnów (zjazd na linię nr 96)
      { lat: 49.9785, lng: 20.9645 }, // Kłokowa
      { lat: 49.9445, lng: 20.9485 }, // Łowczówek Pleśna
    ],
  },

  // 3. Samochód: Katowice → Domki Potok (Myczków / Bieszczady)
  {
    id: "car-katowice-domki-potok",
    typ: "n",
    path: [
      { lat: 50.2577, lng: 19.0173 }, // Katowice
      { lat: 50.2412, lng: 19.1425 }, // Mysłowice (wjazd na A4)
      { lat: 50.1445, lng: 19.4445 }, // Chrzanów (A4)
      { lat: 50.0245, lng: 19.8345 }, // Kraków - obwodnica południowa (A4)
      { lat: 49.9945, lng: 20.4245 }, // Bochnia (A4)
      { lat: 50.0345, lng: 20.9845 }, // Tarnów - północ (A4)
      { lat: 50.0645, lng: 21.4145 }, // Dębica (A4)
      { lat: 50.0745, lng: 22.0145 }, // Rzeszów - węzeł Wschód (A4)
      { lat: 50.0545, lng: 22.2445 }, // Łańcut (A4)
      { lat: 50.0345, lng: 22.4945 }, // Przeworsk (zjazd z A4 w DW835)
      { lat: 49.8445, lng: 22.4445 }, // Pruchnik / Dubiecko (DW835 / DW884)
      { lat: 49.6845, lng: 22.3445 }, // Dynów / Przysietnica (DW835)
      { lat: 49.5612, lng: 22.2056 }, // Sanok (DK28 / DK84)
      { lat: 49.4712, lng: 22.3285 }, // Lesko (DK84 / DW894)
      { lat: 49.4445, lng: 22.4245 }, // Hoczew (DW894)
      { lat: 49.444074, lng: 22.479659 }, // Domki Potok (Myczków)
    ],
  },
];

export const flightRoutes: RoutePoint[] = [
  // ==========================================
  // 1. MADERA (2023)
  // ==========================================
  {
    id: "flight-ktw-fnc",
    typ: "b",
    //typ: "c",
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
    typ: "b",
    //typ: "c",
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
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 25.256664, lng: 55.368307 }, // DXB
    ],
  },
  {
    id: "flight-dxb-cmb",
    typ: "b",
    //typ: "c",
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
    typ: "b",
    //typ: "c",
    path: [
      { lat: 48.118233, lng: 16.566228 }, // VIE
      { lat: 25.271518, lng: 51.600731 }, // DOH
    ],
  },
  {
    id: "flight-doh-kul",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 25.271518, lng: 51.600731 }, // DOH
      { lat: 2.743373, lng: 101.701633 }, // KUL
    ],
  },
  {
    id: "flight-kul-dps",
    typ: "b",
    //typ: "c",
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
    typ: "b",
    //typ: "c",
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
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.08043, lng: 19.788938 }, // KRK
      { lat: 40.492736, lng: -3.563839 }, // MAD
    ],
  },
  {
    id: "flight-mad-mru",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 40.492736, lng: -3.563839 }, // MAD
      { lat: -20.43071, lng: 57.679108 }, // MRU
    ],
  },
  {
    id: "flight-mru-jed",
    typ: "b",
    //typ: "c",
    path: [
      { lat: -20.43071, lng: 57.679108 }, // MRU
      { lat: 21.68543, lng: 39.166107 }, // JED
    ],
  },
  {
    id: "flight-jed-vie",
    typ: "b",
    //typ: "c",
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
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 35.760141, lng: 10.754125 }, // MIR (Monastyr)
    ],
  },
  {
    id: "flight-ktw-gzp",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 36.297465, lng: 32.301315 }, // GZP (Gazipaşa / Alanya)
    ],
  },
  {
    id: "flight-ktw-hrg",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 27.180332, lng: 33.807341 }, // HRG (Hurghada)
    ],
  },
  {
    id: "flight-ktw-rmf",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 25.555023, lng: 34.590764 }, // RMF (Marsa Alam)
    ],
  },
  {
    id: "flight-ktw-her",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 35.339494, lng: 25.176086 }, // HER (Heraklion)
    ],
  },
  {
    id: "flight-ktw-pfo",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 34.712181, lng: 32.488696 }, // PFO (Pafos)
    ],
  },
  {
    id: "flight-ktw-trf",
    typ: "b",
    //typ: "c",
    path: [
      { lat: 50.475412, lng: 19.081145 }, // KTW
      { lat: 59.183896, lng: 10.258797 }, // TRF (Sandefjord Torp)
    ],
  },
];
