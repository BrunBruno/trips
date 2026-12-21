import type { RoutePoint } from "../../../map/RoutesMap";

export const norwayRoutes: RoutePoint[] = [
  // Oslo Ferry
  {
    id: "oslo-ferry",
    typ: "d",
    path: [
      { lat: 59.890496, lng: 10.719741 },
      { lat: 59.890544, lng: 10.720878 },
      { lat: 59.890754, lng: 10.721737 },
      { lat: 59.891212, lng: 10.722327 },
      { lat: 59.891867, lng: 10.722616 },
      { lat: 59.892876, lng: 10.722696 },
      { lat: 59.893788, lng: 10.722535 },
      { lat: 59.894749, lng: 10.722149 },
      { lat: 59.895572, lng: 10.721838 },
      { lat: 59.89688, lng: 10.722181 },
      { lat: 59.897509, lng: 10.722836 },
      { lat: 59.89794, lng: 10.723726 },
      { lat: 59.898353, lng: 10.725425 },
      { lat: 59.898827, lng: 10.727549 },
      { lat: 59.899031, lng: 10.729672 },
      { lat: 59.898904, lng: 10.730716 },
      { lat: 59.899163, lng: 10.730485 },
      { lat: 59.900046, lng: 10.73027 },
      { lat: 59.90421, lng: 10.729734 },
      { lat: 59.907083, lng: 10.729713 },
      { lat: 59.910263, lng: 10.730169 },
    ],
  },

  {
    id: "torp-oslo-train",
    typ: "l",
    simp: true,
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
];
