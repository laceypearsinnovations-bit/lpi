import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig(({ isPreview }) => ({
	appType: "mpa",
	build: { outDir: "dist/client" },
	plugins: [!isPreview && reactRouter()],
	server: {
		host: true,
		strictPort: true,
	},
}));
