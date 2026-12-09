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

    "/fa/products",
    "/en/products",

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
  ],
} satisfies Config;
