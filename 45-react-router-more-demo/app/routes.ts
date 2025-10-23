import {type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
  index("home.tsx"),
  route("02-backend", "02-backend/route.tsx"),
  route("03-streaming", "03-streaming/route.tsx"),
  route("08-actions", "08-actions/route.tsx")
] satisfies RouteConfig;
