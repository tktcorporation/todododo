import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("manifest.webmanifest", "routes/manifest[.webmanifest].ts"),
] satisfies RouteConfig;
