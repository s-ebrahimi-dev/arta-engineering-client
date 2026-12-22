import tailwindcss from "@tailwindcss/vite";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

const base =
  process.env.GITHUB_PAGES === "true" ? "/arta-engineering-client/" : "/";

export default defineConfig({
  base,

  server: {
    host: "localhost",
    port: 5173,
    strictPort: true,
  },
  // Force the internal preview server to use IPv4.
  preview: {
    host: "127.0.0.1",
  },
  plugins: [tailwindcss(), reactRouter()],
});
