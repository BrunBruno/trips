import type { RoutePoint } from "../map/RoutesMap";
import { trainPoints } from "./routes/data-mb/points-train";
import { trainPoints as trainPoints2 } from "./routes/data-bm/points-train";
import { carLongPoints } from "./routes/data-mb/points-car-long";
import { carShortPoints } from "./routes/data-mb/points-car-short";
import { euTrainRoutes } from "./routes/eu/eu-train";
import { flightRoutes } from "./routes/flights";
import { mbPoints } from "./routes/mb";
import { plBussesRoutes } from "./routes/pl/pl-busses";
import { plTrainRoutes } from "./routes/pl/pl-train";
import { toDoPoints } from "./routes/to-to";

export const routesMap: RoutePoint[] = [
  // ...mbPoints,
  ...toDoPoints,
  // ...carLongPoints,
  // ...carShortPoints,
  // ...walkPoints,
  // ...trainPoints,
  // ...trainPoints2,
  // ...busPoints,
  //
  // ...plCarRoutes,
  ...plTrainRoutes,
  // ...plBussesRoutes,
  ...euTrainRoutes,
  // ...euBussesRoutes,
  // ...mauritiusRoutesMap,
  // ...baliRoutesMap,
  // ...creteRoutes,
  // ...sriLankaRoutes,
  //
  // ...ferryRoutes,
  // ...flightRoutes,
];
