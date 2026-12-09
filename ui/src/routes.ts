import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("pages/Home.tsx"),
	route("service", "pages/Service.tsx"),
	route("contact", "pages/Contact.tsx"),
] satisfies RouteConfig;
