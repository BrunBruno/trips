import type { Trip } from "../trips";

export const ferryTrips: Trip[] = [
  // NORWAY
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
];
