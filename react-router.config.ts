import type { Config } from "@react-router/dev/config";

const basename =
  process.env.GITHUB_PAGES === "true" ? "/arta-engineering-client/" : "/";

const prerenderRoutes = [
  "/fa",
  "/en",

  "/fa/about",
  "/en/about",

  "/fa/industries",
  "/en/industries",

  "/fa/products",
  "/en/products",

  // Product Details
  "/fa/products/industrial-centrifugal-pump",
  "/fa/products/industrial-gate-valve",
  "/fa/products/pressure-transmitter",
  "/fa/products/electromagnetic-flow-meter",
  "/fa/products/industrial-electric-motor",
  "/fa/products/industrial-temperature-sensor",

  "/en/products/industrial-centrifugal-pump",
  "/en/products/industrial-gate-valve",
  "/en/products/pressure-transmitter",
  "/en/products/electromagnetic-flow-meter",
  "/en/products/industrial-electric-motor",
  "/en/products/industrial-temperature-sensor",

  // Projects
  "/fa/projects",
  "/en/projects",

  "/fa/services",
  "/en/services",

  "/fa/contact",
  "/en/contact",

  // Project Details - Persian
  "/fa/projects/industrial-water-system",
  "/fa/projects/flow-control-equipment-supply",
  "/fa/projects/industrial-instrumentation-package",

  // Project Details - English
  "/en/projects/industrial-water-system",
  "/en/projects/flow-control-equipment-supply",
  "/en/projects/industrial-instrumentation-package",

  "/fa/request-quote",
  "/en/request-quote",
];

export default {
  appDirectory: "src",
  ssr: false,
  basename,

  ...(process.env.GITHUB_PAGES === "true"
    ? {}
    : { prerender: prerenderRoutes }),
} satisfies Config;
