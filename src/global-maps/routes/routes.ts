import { trainPoints } from "./data-mb/points-train";
import { trainPoints as trainPoints2 } from "./data-bm/points-train";
import { busPoints } from "./data-mb/points-bus";
import { busPoints as busPoints2 } from "./data-bm/points-bus";
import { carLongPoints } from "./data-mb/points-car-long";
import { carShortPoints } from "./data-mb/points-car-short";
import { carLongPoints as carLongPoints2 } from "./data-bm/points-car-long";
import { carShortPoints as carShortPoints2 } from "./data-bm/points-car-short";

import { euTrainRoutes } from "./eu/eu-train";
import { plTrainRoutes } from "./pl/pl-train";
import { toDoPoints } from "./to-to";
import { norwayRoutes } from "./world/norway-routes";
import type { RoutePoint } from "../../map/map-types";
import { sriLankaRoutes } from "./world/sri-lanka-routes";
import { baliRoutes } from "./world/bali-routes";
import { creteRoutes } from "./world/crete-routes";
import { mauritiusRoutesMap } from "./world/mauritius-routes";
import { euBussesRoutes } from "./eu/eu-busses";
import { plBussesRoutes } from "./pl/pl-busses";
import { plCarRoutes } from "./pl/pl-car";
import { mbPoints } from "./to-do/mb";
import { walkPoints } from "./data-mb/points-walk";
import { filteredPoints } from "./filters/filters";
import { plTramRoutes } from "./pl/pl-tram";

export const routesMap: RoutePoint[] = [
  // ...mbPoints,
  ...toDoPoints,
  // ...carLongPoints,
  // ...carShortPoints,
  // ...carLongPoints2,
  // ...carShortPoints2,
  // ...walkPoints,
  // ...trainPoints,
  // ...trainPoints2,
  // ...busPoints,
  ...busPoints2,
  //
  // ...plCarRoutes,
  // ...plTrainRoutes,
  ...plBussesRoutes,
  // ...plTramRoutes,
  // ...euTrainRoutes,
  // ...euBussesRoutes,
  // ...mauritiusRoutesMap,
  // ...baliRoutes,
  // ...creteRoutes,
  // ...sriLankaRoutes,
  // ...norwayRoutes,
  //
  // ...ferryRoutes,
  // ...flightRoutes,
  //
  // ...filteredPoints,
];
