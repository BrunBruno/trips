import type { RoutePoint } from "../../../map/map-types";

export const italyRoutes: RoutePoint[] = [
  {
    id: "sicily-01-cta-catania-transfer",
    typ: "n",
    simp: true,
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
    simp: true,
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
    simp: true,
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
    simp: true,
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
    simp: true,
    path: [
      { lat: 43.536767, lng: 16.299004 }, // SPU Zračna luka Split
      { lat: 43.546757, lng: 16.328936 }, // Kaštel Štafilić (Cesta dr. Franje Tuđmana)
      { lat: 43.551814, lng: 16.337627 }, // Kaštel Novi
      { lat: 43.549781, lng: 16.344235 }, // Kaštel Stari
      { lat: 43.550973, lng: 16.356347 }, // Kaštel Lukšić
      { lat: 43.554197, lng: 16.358631 }, // Villa Comfort
    ],
  },
];
