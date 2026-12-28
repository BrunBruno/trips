import type { Transit } from "../../types";
import { ferryTrips } from "./trips/ferry-trips";
import { trainTrips } from "./trips/train-trips";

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

export const trips: Trip[] = [...trainTrips, ...ferryTrips];
