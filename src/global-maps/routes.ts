import type { RoutePoint } from "../map/RoutesMap";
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
  // ...busPoints,
  //
  // ...plCarRoutes,
  ...plTrainRoutes,
  ...plBussesRoutes,
  // ...euTrainRoutes,
  // ...euBussesRoutes,
  // ...mauritiusRoutesMap,
  // ...baliRoutesMap,
  // ...creteRoutes,
  // ...sriLankaRoutes,
  //
  // ...ferryRoutes,
  // ...flightRoutes,
];
