import type { RoutePoint } from "../../../map/RoutesMap";

export const portugalRoutes: RoutePoint[] = [
  // Funchal-PortoSanto
  {
    id: "trip-2023-08-31-12491-in_ferry",
    typ: "d",
    path: [
      { lat: 33.05992, lng: -16.310836 },
      { lat: 33.059273, lng: -16.311243 },
      { lat: 33.058931, lng: -16.313217 },
      { lat: 33.05769, lng: -16.321951 },
      { lat: 33.055082, lng: -16.327385 },
      { lat: 33.046737, lng: -16.333908 },
      { lat: 33.038296, lng: -16.341032 },
      { lat: 33.012246, lng: -16.356825 },
      { lat: 32.992176, lng: -16.376919 },
      { lat: 32.762929, lng: -16.596409 },
      { lat: 32.734316, lng: -16.617307 },
      { lat: 32.713549, lng: -16.658073 },
      { lat: 32.713742, lng: -16.702789 },
      { lat: 32.707387, lng: -16.740382 },
      { lat: 32.68949, lng: -16.766258 },
      { lat: 32.669764, lng: -16.78199 },
      { lat: 32.647507, lng: -16.795208 },
      { lat: 32.634642, lng: -16.80997 },
      { lat: 32.628571, lng: -16.823188 },
      { lat: 32.628715, lng: -16.843788 },
      { lat: 32.633486, lng: -16.859066 },
      { lat: 32.64028, lng: -16.885501 },
      { lat: 32.642475, lng: -16.907074 },
      { lat: 32.64246, lng: -16.910777 },
      { lat: 32.641788, lng: -16.915142 },
    ],
  },

  {
    id: "madeira-01-fnc-funchal-transfer",
    typ: "n",
    simp: true,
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
    simp: true,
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
    simp: true,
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
    simp: true,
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

  // 6. Objazd wyspy Porto Santo (31 sie. 2023)
  {
    id: "madeira-06-porto-santo-tour",
    typ: "n",
    simp: true,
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
    simp: true,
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
];
