import type { Transit } from "../../types";

export type TripStop = {
  name: string;
  lat: number;
  lng: number;
};

export type Trip = {
  type: Transit;
  /** Dokładne miejsca: start, przystanki pośrednie (przesiadki), cel */
  stops: TripStop[];
  /** Lista `id` odcinków z `routesMap`, które składają się na tę podróż */
  routeIds: string[];
  twoWay?: true;
};

// {
//   type: "",
//   stops: [
//     { name: "",  },
//     { name: "",  },
//   ],
//   routeIds: [],
// },

export const trips: Trip[] = [
  // NORWAY
  {
    type: "train",
    stops: [
      { name: "Oslo Sentralstasjon", lat: 59.91081, lng: 10.753567 },
      { name: "Oslo lufthav stasjon", lat: 60.191979, lng: 11.096203 },
    ],
    routeIds: ["59.91081,10.753567->60.191979,11.096203"],
  },
  {
    type: "train",
    stops: [
      { name: "Torp stasjon", lat: 59.165506, lng: 10.266302 },
      { name: "Oslo Sentralstasjon", lat: 59.91081, lng: 10.753567 },
    ],
    routeIds: ["59.165506,10.266302->59.91081,10.753567"],
  },
  {
    type: "metro",
    stops: [
      { name: "Jernbanetorget", lat: 59.912201, lng: 10.75134 },
      { name: "Holmenkollen", lat: 59.960355, lng: 10.663009 },
    ],
    routeIds: [
      "59.912201,10.75134->59.93299,10.710335",
      "59.93299,10.710335->59.960355,10.663009",
    ],
    twoWay: true,
  },
  {
    type: "metro",
    stops: [
      { name: "Jernbanetorget", lat: 59.912201, lng: 10.75134 },
      { name: "Borgen", lat: 59.934592, lng: 10.695706 },
    ],
    routeIds: [
      "59.912201,10.75134->59.93299,10.710335",
      "59.93299,10.710335->59.934592,10.695706",
    ],
    twoWay: true,
  },
  {
    type: "ferry",
    stops: [
      { name: "Aker brygge", lat: 59.910263, lng: 10.730169 },
      { name: "Hovedøya", lat: 59.898904, lng: 10.730716 },
    ],
    routeIds: ["59.898904,10.730716->59.910263,10.730169"],
  },
  {
    type: "ferry",
    stops: [
      { name: "Hovedøya", lat: 59.898904, lng: 10.730716 },
      { name: "Aker brygge", lat: 59.910263, lng: 10.730169 },
    ],
    routeIds: [
      "59.898904,10.730716->59.910263,10.730169",
      "59.898904,10.730716->59.898904,10.730716",
    ],
  },

  // KATOWICE-WIEN
  {
    type: "train",
    stops: [
      { name: "Katowice", lat: 50.257605, lng: 19.017098 },
      { name: "Wien Hauptbahnhof", lat: 48.184947, lng: 16.376844 },
    ],
    routeIds: [
      "50.257798,19.012793->50.257605,19.017098", // Katowice - Zachód
      "50.257798,19.012793->50.336574,18.234052", // Katowice <> Brzeźce
      "48.175876,16.394289->48.184947,16.376844", // WIEN
      "49.459918,17.43484->48.175876,16.394289", // Przerów <> Wien
      "49.897775,18.35351->49.459918,17.43484", // Przerów <> Bohumin
      "49.916389,18.322492->49.897775,18.35351", // Bohumin
      "49.939371,18.303356->49.916389,18.322492", // Chałupki
      "50.336574,18.234052->49.939371,18.303356", // BRZEŹCE-RUDYSZWAŁD
    ],
    twoWay: true,
  },
  // KATOWICE-WIEN
  {
    type: "train",
    stops: [
      { name: "Wien Hauptbahnhof", lat: 48.184947, lng: 16.376844 },
      { name: "Katowice", lat: 50.257605, lng: 19.017098 },
    ],
    routeIds: [
      "50.257798,19.012793->50.257605,19.017098", // Katowice - Zachód
      "48.175876,16.394289->48.184947,16.376844", // WIEN
      "49.459918,17.43484->48.175876,16.394289", // Przerów <> Wien
      "49.897775,18.35351->49.459918,17.43484", // Przerów <> Bohumin
      "49.916389,18.322492->49.897775,18.35351", // Bohumin
      "49.939371,18.303356->49.916389,18.322492", // Chałupki
      "50.145261,18.75135->49.939371,18.303356", // Rudyszwałd <> Orzesze
      "50.145261,18.75135->50.213227,18.96997", // Orzesze <> Piotrowice
      "50.213227,18.96997->50.257798,19.012793", // Piotrowice <> Katowice
    ],
  },
  // WIEN-WIEN-AIRPORT
  {
    type: "train",
    stops: [
      { name: "Wien Hauptbahnhof", lat: 48.184947, lng: 16.376844 },
      { name: "Flughafen Wien", lat: 48.121092, lng: 16.562934 },
    ],
    routeIds: [
      "48.175876,16.394289->48.184947,16.376844", // WIEN
      "48.121092,16.562934->48.175876,16.394289", // WIEN <> WIE
    ],
    twoWay: true,
  },

  {
    type: "train",
    stops: [
      { name: "Wien Westbahnhof", lat: 48.1964, lng: 16.335671 },
      { name: "Wien Hauptbahnhof", lat: 48.184947, lng: 16.376844 },
    ],
    routeIds: [
      "48.190361,16.283569->48.1964,16.335671", // WIEN-WEST <> WIEN-S(WIEN-WEST-ZURYCH)
      "48.184947,16.376844->48.190361,16.283569", //WIEN <> WIEN-S(WIEN-WEST-ZURYCH)
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Wien Hauptbahnhof", lat: 48.184947, lng: 16.376844 },
      { name: "Zürich HB", lat: 47.378245, lng: 8.539126 },
    ],
    routeIds: [
      "48.184947,16.376844->48.190361,16.283569", //WIEN <> WIEN-S(WIEN-WEST-ZURYCH)
      "47.166401,9.479579->48.190361,16.283569", // WIEN-S(WIEN-WEST-ZURYCH) <> BUCHS
      "47.166401,9.479579->47.168998,9.478678", // BUCHS
      "47.166401,9.479579->47.039726,9.45474", // BUCHS <> SARGANS
      "47.039726,9.45474->47.378245,8.539126", // SARGANS <> ZURYCH
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Zürich HB", lat: 47.378245, lng: 8.539126 },
      { name: "Chur", lat: 46.853671, lng: 9.529493 },
    ],
    routeIds: [
      "47.039726,9.45474->47.378245,8.539126", // SARGANS <> ZURYCH
      "46.853671,9.529493->47.039726,9.45474", // SARGANS <> CHUR
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Chur", lat: 46.853671, lng: 9.529493 },
      { name: "St.Moritz", lat: 46.4979, lng: 9.8459 },
    ],
    routeIds: [
      "46.4979,9.8459->46.853671,9.529493", // CHUR <> ST.MORITZ
    ],
  },

  {
    type: "train",
    stops: [
      { name: "St.Moritz", lat: 46.497796, lng: 9.84617 },
      { name: "Tirano", lat: 46.215886, lng: 10.166131 },
    ],
    routeIds: [
      "46.497796,9.84617->46.215886,10.166131", // ST.MORITZ <> TIRANO
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Colico", lat: 46.13811, lng: 9.375236 },
      { name: "Bellano Tartavalle Terme", lat: 46.039865, lng: 9.302967 },
    ],
    routeIds: [
      "46.13811,9.375236->46.039865,9.302967", // COLICO <> BELLANO
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Bellano Tartavalle Terme", lat: 46.039865, lng: 9.302967 },
      { name: "Milano Centrale", lat: 45.4863, lng: 9.2049 },
    ],
    routeIds: [
      "46.039865,9.302967->45.498395,9.21509", //  BELLANO <> MILAN
      "45.496776,9.215244->45.498395,9.21509", // MILAN
      "45.4863,9.2049->45.496776,9.215244", // MILANO-CENTRALE
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Milano Centrale", lat: 45.4863, lng: 9.2049 },
      { name: "Milano Porta Garibaldi", lat: 45.4851, lng: 9.186646 },
    ],
    routeIds: [
      "45.498395,9.21509->45.4851,9.186646", // MILANO-CENTRALE <> MILANO-GARIBALDI
      "45.496776,9.215244->45.498395,9.21509", // MILAN
      "45.4863,9.2049->45.496776,9.215244", // MILANO-CENTRALE
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Milano Centrale", lat: 45.4863, lng: 9.2049 },
      { name: "Ventimiglia", lat: 43.792875, lng: 7.61003 },
    ],
    routeIds: [
      "45.4863,9.2049->45.496776,9.215244", // Milano-Centrale
      "45.496776,9.215244->44.41733,8.918389", // Milan <> Genova
      "44.41733,8.918389->44.41733,8.918389", // Genova
      "44.41733,8.918389->43.792875,7.61003", // Genova <> Ventimiglia
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Ventimiglia", lat: 43.792875, lng: 7.61003 },
      { name: "Cannes La Bocca", lat: 43.548645, lng: 6.986641 },
    ],
    routeIds: [
      "43.792875,7.61003->43.554147,7.019771", // Ventimiglia <> Cannes La Bocca
      "43.554147,7.019771->43.548645,6.986641", // Cannes <> Cannes La Bocca
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Cannes La Bocca", lat: 43.548645, lng: 6.986641 },
      { name: "Cannes", lat: 43.554147, lng: 7.019771 },
    ],
    routeIds: [
      "43.554147,7.019771->43.548645,6.986641", // Cannes <> Cannes La Bocca
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Cannes", lat: 43.554147, lng: 7.019771 },
      { name: "Marseille Saint-Charles", lat: 43.302721, lng: 5.380599 },
    ],
    routeIds: [
      "43.554147,7.019771->43.548645,6.986641", // Cannes <> Cannes La Bocca
      "43.548645,6.986641->43.308451,5.390854", // Cannes  <> Marseille Saint-Charles
      "43.308451,5.390854->43.302721,5.380599", // Marseille Saint-Charles
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Marseille Saint-Charles", lat: 43.302721, lng: 5.380599 },
      { name: "Montpellier Saint-Roch", lat: 43.604224, lng: 3.880517 },
    ],
    routeIds: [
      "43.308451,5.390854->43.302721,5.380599", // Marseille Saint-Charles
      "43.308451,5.390854->43.82057,4.498952", // Marseille <> Nimes
      "43.82057,4.498952->43.604224,3.880517", // Nimes <> Montpellier
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Montpellier Saint-Roch", lat: 43.604224, lng: 3.880517 },
      { name: "Portbou", lat: 42.424359, lng: 3.157447 },
    ],
    routeIds: [
      "43.604224,3.880517->42.6925,2.880644", // Montpellier <> Perpignan
      "42.6925,2.880644->42.424359,3.157447", // Perpignan <> Portbou
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Portbou", lat: 42.424359, lng: 3.157447 },
      { name: "Girona", lat: 41.979138, lng: 2.816775 },
    ],
    routeIds: [
      "42.424359,3.157447->41.979138,2.816775", // Portbou <> Girona
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Girona", lat: 41.979138, lng: 2.816775 },
      { name: "Gare de Lyon", lat: 48.844749, lng: 2.374947 },
    ],
    routeIds: [
      "43.82057,4.498952->48.844749,2.374947", // Nimes <> Paris
      "43.604224,3.880517->42.6925,2.880644", // Montpellier <> Perpignan
      "41.978859,2.816616->42.6925,2.880644", // Girona <> Perpignan
      "43.82057,4.498952->43.604224,3.880517", // Nimes <> Montpellier
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Gare de l'Est", lat: 48.87679, lng: 2.359225 },
      { name: "Mannheim Hbf", lat: 49.478728, lng: 8.47116 },
    ],
    routeIds: [
      "48.87679,2.359225->49.481935,8.459037", // Paris <> Mannheim
      "49.481935,8.459037->49.478728,8.47116", // Mannheim
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Mannheim Hbf", lat: 49.478728, lng: 8.47116 },
      { name: "Berlin Hauptbahnhof", lat: 52.525062, lng: 13.369606 },
    ],
    routeIds: [
      "49.481935,8.459037->49.478728,8.47116", // Mannheim
      "49.481935,8.459037->50.092822,8.660239", // Mannheim <> Frankfurt
      "50.092822,8.660239->50.105023,8.659964", // Frankfurt
      "50.092822,8.660239->52.331926,13.268018", // Frankfurt <> Berlin
      "52.331926,13.268018->52.333798,13.277404", //
      "52.333798,13.277404->52.345855,13.282503", //
      "52.345855,13.282503->52.525062,13.369606", // Berlin
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Berlin Hauptbahnhof", lat: 52.525062, lng: 13.369606 },
      { name: "Praha hlavní nádraží", lat: 50.083159, lng: 14.435476 },
    ],
    routeIds: [
      "52.345855,13.282503->52.331926,13.268018", //
      "52.331926,13.268018->52.333798,13.277404", //
      "52.345855,13.282503->52.525062,13.369606", // Berlin
      "52.333798,13.277404->50.083159,14.435476", // Berlin <> Prague
    ],
  },

  {
    type: "train",
    stops: [
      { name: "Praha hlavní nádraží", lat: 50.083159, lng: 14.435476 },
      { name: "Katowice", lat: 50.257605, lng: 19.017098 },
    ],
    routeIds: [
      "50.083159,14.435476->49.459918,17.43484", // Praga <> Przerów
      "49.897775,18.35351->49.459918,17.43484", // Przerów <> Bohumin
      "49.916389,18.322492->49.897775,18.35351", // Bohumin
      "49.939371,18.303356->49.916389,18.322492", // Chałupki
      "50.257798,19.012793->50.336574,18.234052", // Katowice <> Brzeźce
      "50.257798,19.012793->50.257605,19.017098", // Katowice - Zachód
      "50.336574,18.234052->49.939371,18.303356", // BRZEŹCE <> RUDYSZWAŁD
    ],
  },
];
