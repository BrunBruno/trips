import { trainPoints } from "./data-mb/points-train";
import { trainPoints as trainPoints2 } from "./data-bm/points-train";
import { euTrainRoutes } from "./eu/eu-train";
import { plTrainRoutes } from "./pl/pl-train";
import { toDoPoints } from "./to-to";
import { norwayRoutes } from "./world/norway-routes";
import type { RoutePoint } from "../../map/map-types";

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
  ...norwayRoutes,
  //
  // ...ferryRoutes,
  // ...flightRoutes,
];
