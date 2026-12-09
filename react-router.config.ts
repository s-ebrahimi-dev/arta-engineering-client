import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src",
  ssr: false,

  prerender: [
    "/",
    "/fa",
    "/en",
    "/fa/about",
    "/en/about",
    "/fa/industries",
    "/en/industries",
  ],
} satisfies Config;
