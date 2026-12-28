import type { Trip } from "../trips";

export const trainTrips: Trip[] = [
  // MALAYSIA
  {
    type: "train",
    stops: [
      {
        name: "Kuala Lumpur International Airport",
        lat: 2.754581,
        lng: 101.704269,
      },
      { name: "KL Sentral", lat: 3.134003, lng: 101.686306 },
    ],
    routeIds: ["2.754581,101.704269->3.134003,101.686306"],
  },
  {
    type: "metro",
    stops: [
      { name: "KL Sentral", lat: 3.134003, lng: 101.686306 },
      { name: "Batu Caves", lat: 3.237804, lng: 101.681194 },
    ],
    routeIds: ["3.134003,101.686306->3.237804,101.681194"],
    twoWay: true,
  },
  {
    type: "metro",
    stops: [
      { name: "Pasar Seni", lat: 3.142579, lng: 101.69538 },
      { name: "KL Sentral", lat: 3.134003, lng: 101.686306 },
    ],
    routeIds: ["3.134003,101.686306->3.142579,101.69538"],
  },
  {
    type: "metro",
    stops: [
      { name: "KL Sentral", lat: 3.132653, lng: 101.687931 },
      { name: "Medan Tuanku", lat: 3.1593, lng: 101.698868 },
    ],
    routeIds: ["3.132653,101.687931->3.1593,101.698868"],
    twoWay: true,
  },

  //SRI LANKA
  {
    type: "train",
    stops: [
      { name: "Kandy", lat: 7.289594, lng: 80.63198 },
      { name: "Ella", lat: 6.875888, lng: 81.047172 },
    ],
    routeIds: ["7.289594,80.63198->6.875888,81.047172"],
  },
  {
    type: "train",
    stops: [
      { name: "Beliatta", lat: 6.042244, lng: 80.736881 },
      { name: "Talpe", lat: 5.998521, lng: 80.280167 },
    ],
    routeIds: ["6.042244,80.736881->5.998521,80.280167"],
  },
  {
    type: "train",
    stops: [
      { name: "Talpe", lat: 5.998521, lng: 80.280167 },
      { name: "Fort Railway station", lat: 6.933423, lng: 79.850018 },
    ],
    routeIds: [
      "5.998521,80.280167->6.038565,80.21422", // Talpe <> Galle
      "6.038565,80.21422->6.034706,80.214179", // Galle
      "6.038565,80.21422->6.933423,79.850018", // Galle <> Colombo
    ],
  },

  // DUBAJ
  {
    type: "train",
    stops: [
      { name: "Al Garhoud", lat: 25.249499, lng: 55.340067 },
      { name: "Dubai Mall", lat: 25.201293, lng: 55.269428 },
    ],
    routeIds: ["25.249499,55.340067->25.201293,55.269428"],
  },
  {
    type: "train",
    stops: [
      { name: "Dubai Mall", lat: 25.201293, lng: 55.269428 },
      { name: "Mall of the Emirates", lat: 25.121208, lng: 55.200427 },
    ],
    routeIds: ["25.201293,55.269428->25.121208,55.200427"],
  },
  {
    type: "train",
    stops: [
      { name: "Mall of the Emirates", lat: 25.121208, lng: 55.200427 },
      { name: "Al Fardan Exchange", lat: 25.088685, lng: 55.157842 },
    ],
    routeIds: ["25.121208,55.200427->25.088685,55.157842"],
  },
  {
    type: "train",
    stops: [
      { name: "Al Fardan Exchange", lat: 25.088685, lng: 55.157842 },
      { name: "Emirates Metro Station 2", lat: 25.241121, lng: 55.365457 },
    ],
    routeIds: [
      "25.241121,55.365457->25.249499,55.340067",
      "25.201293,55.269428->25.121208,55.200427",
      "25.121208,55.200427->25.088685,55.157842",
      "25.249499,55.340067->25.201293,55.269428",
    ],
  },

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
  // WIEN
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
  // WIEN-ZURYCH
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
  // ZURYCH-CHUR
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
  // CHUR-ST.MORITZ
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
  // ST.MORITZ-TIRANO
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
  // COLICO-BELLANO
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
  // BELLANO-MILAN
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
  // MILAN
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
  // MILAN-VENTIMIGLIA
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
  // VENTIMIGLIA-CANNES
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
  // CANNES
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
  // CANNES-MARSEILLE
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
  // MARSEILLE-MONTPELLIER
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
  // MONTPELLIER-PORTBOU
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
  //PORTBOU-GIRONA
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
  // GIRONA-PARIS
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
  // PARIS-MANNHEIM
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
  // MANNHEIM-BERLIN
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
  // BERLIN-PRAGA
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
  // PRAGA-KATOWICE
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

  // METRO PARIS
  {
    type: "metro",
    stops: [
      { name: "Gare de Lyon", lat: 48.845749, lng: 2.372694 },
      { name: "Palais Royal - Musée du Louvre", lat: 48.862339, lng: 2.336593 },
    ],
    routeIds: ["48.862339,2.336593->48.852288,2.369973"],
  },
  {
    type: "metro",
    stops: [
      { name: "École Militaire", lat: 48.854669, lng: 2.306114 },
      { name: "Ledru-Rollin", lat: 48.851642, lng: 2.375212 },
    ],
    routeIds: [
      "48.854669,2.306114->48.866366,2.322671",
      "48.869809,2.325359->48.866366,2.322671",
      "48.851642,2.375212->48.869613,2.354143", // Ledru <> Strasbourg
      "48.869613,2.354143->48.869809,2.325359", // Strasbourg <> Madeleine
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "Ledru-Rollin", lat: 48.851642, lng: 2.375212 },
      { name: "Abbesses", lat: 48.884381, lng: 2.338504 },
    ],
    routeIds: [
      "48.869809,2.325359->48.884381,2.338504", // Madeleine <> Abbesses
      "48.851642,2.375212->48.869613,2.354143", // Ledru <> Strasbourg
      "48.869613,2.354143->48.869809,2.325359", // Strasbourg <> Madeleine
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "Abbesses", lat: 48.884381, lng: 2.338504 },
      { name: "Concorde", lat: 48.866366, lng: 2.322671 },
    ],
    routeIds: [
      "48.869809,2.325359->48.866366,2.322671",
      "48.869809,2.325359->48.884381,2.338504",
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "Ledru-Rollin", lat: 48.851642, lng: 2.375212 },
      { name: "Gare de l'Est", lat: 48.876966, lng: 2.358371 },
    ],
    routeIds: [
      "48.851642,2.375212->48.869613,2.354143", // Ledru <> Strasbourg
      "48.869613,2.354143->48.876966,2.358371",
    ],
  },

  // METRO MILAN
  {
    type: "metro",
    stops: [
      { name: "Cenisio", lat: 45.487422, lng: 9.172721 },
      { name: "Genova GS", lat: 45.452833, lng: 9.16975 },
    ],
    routeIds: [
      "45.487422,9.172721->45.483253,9.187721", // Cenisio <> Garibaldi
      "45.483253,9.187721->45.471904,9.182352", // Garibaldi <> Lanza
      "45.471904,9.182352->45.468413,9.176608", // Lanza <> Cadorna
      "45.468413,9.176608->45.458401,9.169533", // Cadorna <> S. Agostino
      "45.458401,9.169533->45.452833,9.16975", // S. Agostino <> Genova
    ],
    twoWay: true,
  },
  {
    type: "metro",
    stops: [
      { name: "Cenisio", lat: 45.487422, lng: 9.172721 },
      { name: "Lanza", lat: 45.471904, lng: 9.182352 },
    ],
    routeIds: [
      "45.487422,9.172721->45.483253,9.187721", // Cenisio <> Garibaldi
      "45.483253,9.187721->45.471904,9.182352", // Garibaldi <> Lanza
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "Duomo", lat: 45.464396, lng: 9.189347 },
      { name: "Gioia", lat: 45.484675, lng: 9.195157 },
    ],
    routeIds: [
      "45.468413,9.176608->45.464396,9.189347", // Cadorna <> Duomo
      "45.483253,9.187721->45.471904,9.182352", // Garibaldi <> Lanza
      "45.471904,9.182352->45.468413,9.176608", // Lanza <> Cadorna
      "45.483253,9.187721->45.484675,9.195157", // Garibaldi <> Gioia
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "Cenisio", lat: 45.487422, lng: 9.172721 },
      { name: "Centrale FS", lat: 45.484438, lng: 9.203047 },
    ],
    routeIds: [
      "45.487422,9.172721->45.483253,9.187721", // Cenisio <> Garibaldi
      "45.483253,9.187721->45.484675,9.195157", // Garibaldi <> Gioia
      "45.484675,9.195157->45.484438,9.203047", // Gioia <> Centre
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "S. Agostino", lat: 45.458401, lng: 9.169533 },
      { name: "Cenisio", lat: 45.487422, lng: 9.172721 },
    ],
    routeIds: [
      "45.487422,9.172721->45.483253,9.187721", // Cenisio <> Garibaldi
      "45.483253,9.187721->45.471904,9.182352", // Garibaldi <> Lanza
      "45.471904,9.182352->45.468413,9.176608", // Lanza <> Cadorna
      "45.468413,9.176608->45.458401,9.169533", // Cadorna <> S. Agostino
    ],
  },

  // METRO MADRID
  {
    type: "metro",
    stops: [
      { name: "Avenida de América", lat: 40.43793, lng: -3.67648 },
      { name: "Pueblo Nuevo", lat: 40.435681, lng: -3.64282 },
    ],
    routeIds: [
      "40.43793,-3.67648->40.435681,-3.64282", // Avenida de América <> Pueblo Nuevo
    ],
    twoWay: true,
  },
  {
    type: "metro",
    stops: [
      { name: "Pueblo Nuevo", lat: 40.435681, lng: -3.64282 },
      { name: "Ópera", lat: 40.418288, lng: -3.709391 },
    ],
    routeIds: [
      "40.435681,-3.64282->40.431061,-3.66269", // Nuevo <> Ventas
      "40.431061,-3.66269->40.419863,-3.701374", // Ventas <> Grand Via
      "40.419863,-3.701374->40.418288,-3.709391", // Grand Via <> Opera
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "Retiro", lat: 40.420443, lng: -3.685499 },
      { name: "Pueblo Nuevo", lat: 40.435681, lng: -3.64282 },
    ],
    routeIds: [
      "40.420443,-3.685499->40.431061,-3.66269", // Retiro <> Ventas
      "40.435681,-3.64282->40.431061,-3.66269", // Nuevo <> Ventas
    ],
  },
  {
    type: "metro",
    stops: [
      { name: "Pueblo Nuevo", lat: 40.435681, lng: -3.64282 },
      { name: "Atocha", lat: 40.406797, lng: -3.689039 },
    ],
    routeIds: [
      "40.435681,-3.64282->40.431061,-3.66269", // Nuevo <> Ventas
      "40.431061,-3.66269->40.419863,-3.701374", // Ventas <> Grand Via
      "40.406797,-3.689039->40.419863,-3.701374", // Grand Via <> Atocha
    ],
  },
];
