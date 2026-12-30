import type { RoutePoint } from "../../map/map-types";
import { euTrainRoutes } from "./eu/eu-train";
import { plTrainRoutes } from "./pl/pl-train";
import { norwayRoutes } from "./world/norway-routes";
import { sriLankaRoutes } from "./world/sri-lanka-routes";
import { baliRoutes } from "./world/bali-routes";
import { creteRoutes } from "./world/crete-routes";
import { mauritiusRoutesMap } from "./world/mauritius-routes";
import { euBussesRoutes } from "./eu/eu-busses";
import { plBussesRoutes } from "./pl/pl-busses";
import { plCarRoutes } from "./pl/pl-car";
import { filteredPoints } from "./filters/filters";
import { plTramRoutes } from "./pl/pl-tram";

export const routesMap: RoutePoint[] = [
  // ...mbPoints,
  // ...toDoPoints,
  // ...carLongPoints,
  // ...carShortPoints,
  // ...carLongPoints2,
  // ...carShortPoints2,
  // ...walkPoints,
  // ...trainPoints,
  // ...trainPoints2,
  //
  ...plCarRoutes,
  ...plTrainRoutes,
  ...plBussesRoutes,
  ...plTramRoutes,
  ...euTrainRoutes,
  ...euBussesRoutes,
  ...mauritiusRoutesMap,
  ...baliRoutes,
  ...creteRoutes,
  ...sriLankaRoutes,
  ...norwayRoutes,
  // ...flightRoutes,
  //
  ...filteredPoints,
];
