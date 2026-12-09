import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import type { Config } from "@react-router/dev/config";

export default {
	appDirectory: "src",
	buildDirectory: "dist",
	prerender: ["/", "/service", "/contact"],
	routeDiscovery: { mode: "initial" },
	ssr: false,
	async buildEnd({ reactRouterConfig }) {
		// Unknown URLs must return 404 instead of serving an app shell.
		await rm(
			resolve(
				reactRouterConfig.buildDirectory,
				"client",
				"__spa-fallback.html"
			),
			{ force: true }
		);
	},
} satisfies Config;
