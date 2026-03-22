import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(async ({ mode }) => {
  let inspectorPlugin: any = undefined;
  if (mode === "development") {
    try {
      const mod = await import("vite-plugin-react-inspector");
      inspectorPlugin = mod.default || mod.inspector || mod.reactInspector;
    } catch (e) {
      inspectorPlugin = undefined;
    }
  }

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), mode === "development" && inspectorPlugin && inspectorPlugin()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
