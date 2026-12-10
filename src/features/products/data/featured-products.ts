import type { Product } from "../types";

export const featuredProducts: Product[] = [
  {
    slug: "industrial-centrifugal-pump",
    category: "pumps",
    image: "/images/products/industrial-centrifugal-pump.jpg",
    titleKey: "featuredProducts.items.centrifugalPump.title",
    descriptionKey: "featuredProducts.items.centrifugalPump.description",
    technicalDescriptionKey:
      "productDetail.items.centrifugalPump.technicalDescription",

    featureKeys: [
      "productDetail.items.centrifugalPump.features.fluidTransfer",
      "productDetail.items.centrifugalPump.features.operatingPrinciple",
      "productDetail.items.centrifugalPump.features.selectionFactors",
    ],
    specifications: [
      {
        labelKey: "productDetail.items.centrifugalPump.specifications.flowRate",
        value: "10–250 m³/h",
      },
      {
        labelKey: "productDetail.items.centrifugalPump.specifications.head",
        value: "10–100 m",
      },
      {
        labelKey:
          "productDetail.items.centrifugalPump.specifications.operatingTemperature",
        value: "−10 to 120 °C",
      },
      {
        labelKey: "productDetail.items.centrifugalPump.specifications.pressure",
        value: "Up to 16 bar",
      },
      {
        labelKey:
          "productDetail.items.centrifugalPump.specifications.connection",
        value: "DN 25–200",
      },
      {
        labelKey: "productDetail.items.centrifugalPump.specifications.material",
        value: "Cast iron / Stainless steel",
      },
    ],
    catalog: {
      fa: {
        href: "/catalogs/centrifugal-pump/catalog-fa.pdf",
        fileName: "catalog-fa.pdf",
        labelKey: "productDetail.catalogFile",
      },
      en: {
        href: "/catalogs/centrifugal-pump/catalog-en.pdf",
        fileName: "catalog-en.pdf",
        labelKey: "productDetail.catalogFile",
      },
    },
  },
  {
    slug: "industrial-gate-valve",
    category: "valves",
    image: "/images/products/industrial-gate-valve.webp",
    titleKey: "featuredProducts.items.gateValve.title",
    descriptionKey: "featuredProducts.items.gateValve.description",
    technicalDescriptionKey:
      "productDetail.items.gateValve.technicalDescription",

    featureKeys: [
      "productDetail.items.gateValve.features.flowIsolation",
      "productDetail.items.gateValve.features.lowFlowResistance",
      "productDetail.items.gateValve.features.industrialApplications",
    ],
    specifications: [
      {
        labelKey: "productDetail.items.gateValve.specifications.sizeRange",
        value: "DN 50–600",
      },
      {
        labelKey: "productDetail.items.gateValve.specifications.pressureClass",
        value: "PN 10–40",
      },
      {
        labelKey:
          "productDetail.items.gateValve.specifications.operatingTemperature",
        value: "−20 to 250 °C",
      },
      {
        labelKey: "productDetail.items.gateValve.specifications.bodyMaterial",
        value: "Carbon Steel / Stainless Steel",
      },
      {
        labelKey: "productDetail.items.gateValve.specifications.endConnection",
        value: "Flanged",
      },
      {
        labelKey: "productDetail.items.gateValve.specifications.operation",
        value: "Handwheel / Gear Operator",
      },
    ],
    catalog: {
      fa: {
        href: "/catalogs/industrial-gate-valve/catalog-fa.pdf",
        fileName: "catalog-fa.pdf",
        labelKey: "productDetail.catalogFile",
      },
      en: {
        href: "/catalogs/industrial-gate-valve/catalog-en.pdf",
        fileName: "catalog-en.pdf",
        labelKey: "productDetail.catalogFile",
      },
    },
  },
  {
    slug: "pressure-transmitter",
    category: "instrumentation",
    image: "/images/products/pressure-transmitter.jpg",
    titleKey: "featuredProducts.items.pressureTransmitter.title",
    descriptionKey: "featuredProducts.items.pressureTransmitter.description",
    technicalDescriptionKey:
      "productDetail.items.pressureTransmitter.technicalDescription",

    featureKeys: [
      "productDetail.items.pressureTransmitter.features.pressureMeasurement",
      "productDetail.items.pressureTransmitter.features.signalTransmission",
      "productDetail.items.pressureTransmitter.features.processIntegration",
    ],
    specifications: [
      {
        labelKey:
          "productDetail.items.pressureTransmitter.specifications.measurementRange",
        value: "0–10 bar",
      },
      {
        labelKey:
          "productDetail.items.pressureTransmitter.specifications.outputSignal",
        value: "4–20 mA",
      },
      {
        labelKey:
          "productDetail.items.pressureTransmitter.specifications.accuracy",
        value: "±0.5% FS",
      },
      {
        labelKey:
          "productDetail.items.pressureTransmitter.specifications.supplyVoltage",
        value: "12–36 V DC",
      },
      {
        labelKey:
          "productDetail.items.pressureTransmitter.specifications.processConnection",
        value: "1/2 in NPT",
      },
      {
        labelKey:
          "productDetail.items.pressureTransmitter.specifications.wettedMaterial",
        value: "Stainless Steel 316L",
      },
    ],
    catalog: {
      fa: {
        href: "/catalogs/pressure-transmitter/catalog-fa.pdf",
        fileName: "catalog-fa.pdf",
        labelKey: "productDetail.catalogFile",
      },
      en: {
        href: "/catalogs/pressure-transmitter/catalog-en.pdf",
        fileName: "catalog-en.pdf",
        labelKey: "productDetail.catalogFile",
      },
    },
  },
  {
    slug: "electromagnetic-flow-meter",
    category: "instrumentation",
    image: "/images/products/electromagnetic-flow-meter.jpg",
    titleKey: "featuredProducts.items.flowMeter.title",
    descriptionKey: "featuredProducts.items.flowMeter.description",
    technicalDescriptionKey:
      "productDetail.items.flowMeter.technicalDescription",

    featureKeys: [
      "productDetail.items.flowMeter.features.conductiveLiquidMeasurement",
      "productDetail.items.flowMeter.features.noMovingParts",
      "productDetail.items.flowMeter.features.automationIntegration",
    ],
    specifications: [
      {
        labelKey:
          "productDetail.items.flowMeter.specifications.flowVelocityRange",
        value: "0.3–10 m/s",
      },
      {
        labelKey: "productDetail.items.flowMeter.specifications.nominalSize",
        value: "DN 25–300",
      },
      {
        labelKey: "productDetail.items.flowMeter.specifications.accuracy",
        value: "±0.5% of reading",
      },
      {
        labelKey: "productDetail.items.flowMeter.specifications.outputSignal",
        value: "4–20 mA / Pulse",
      },
      {
        labelKey: "productDetail.items.flowMeter.specifications.powerSupply",
        value: "24 V DC",
      },
      {
        labelKey:
          "productDetail.items.flowMeter.specifications.linerElectrodeMaterial",
        value: "PTFE / Stainless Steel 316L",
      },
    ],
    catalog: {
      fa: {
        href: "/catalogs/electromagnetic-flow-meter/catalog-fa.pdf",
        fileName: "catalog-fa.pdf",
        labelKey: "productDetail.catalogFile",
      },
      en: {
        href: "/catalogs/electromagnetic-flow-meter/catalog-en.pdf",
        fileName: "catalog-en.pdf",
        labelKey: "productDetail.catalogFile",
      },
    },
  },
  {
    slug: "industrial-electric-motor",
    category: "electricalEquipment",
    image: "/images/products/industrial-electric-motor.jpg",
    titleKey: "featuredProducts.items.electricMotor.title",
    descriptionKey: "featuredProducts.items.electricMotor.description",
    technicalDescriptionKey:
      "productDetail.items.electricMotor.technicalDescription",

    featureKeys: [
      "productDetail.items.electricMotor.features.energyConversion",
      "productDetail.items.electricMotor.features.industrialApplications",
      "productDetail.items.electricMotor.features.systemIntegration",
    ],
    specifications: [
      {
        labelKey: "productDetail.items.electricMotor.specifications.ratedPower",
        value: "7.5 kW",
      },
      {
        labelKey:
          "productDetail.items.electricMotor.specifications.ratedVoltage",
        value: "400 V AC",
      },
      {
        labelKey: "productDetail.items.electricMotor.specifications.frequency",
        value: "50 Hz",
      },
      {
        labelKey: "productDetail.items.electricMotor.specifications.ratedSpeed",
        value: "1,450 rpm",
      },
      {
        labelKey:
          "productDetail.items.electricMotor.specifications.protectionClass",
        value: "IP55",
      },
      {
        labelKey:
          "productDetail.items.electricMotor.specifications.insulationClass",
        value: "Class F",
      },
    ],
    catalog: {
      fa: {
        href: "/catalogs/industrial-electric-motor/catalog-fa.pdf",
        fileName: "catalog-fa.pdf",
        labelKey: "productDetail.catalogFile",
      },
      en: {
        href: "/catalogs/industrial-electric-motor/catalog-en.pdf",
        fileName: "catalog-en.pdf",
        labelKey: "productDetail.catalogFile",
      },
    },
  },
  {
    slug: "industrial-temperature-sensor",
    category: "instrumentation",
    image: "/images/products/industrial-temperature-sensor.jpg",
    titleKey: "featuredProducts.items.temperatureSensor.title",
    descriptionKey: "featuredProducts.items.temperatureSensor.description",
    technicalDescriptionKey:
      "productDetail.items.temperatureSensor.technicalDescription",

    featureKeys: [
      "productDetail.items.temperatureSensor.features.measurementPrinciples",
      "productDetail.items.temperatureSensor.features.processMonitoring",
      "productDetail.items.temperatureSensor.features.systemIntegration",
    ],
    specifications: [
      {
        labelKey:
          "productDetail.items.temperatureSensor.specifications.sensorType",
        value: "Pt100 RTD",
      },
      {
        labelKey:
          "productDetail.items.temperatureSensor.specifications.measurementRange",
        value: "−30 to 250 °C",
      },
      {
        labelKey:
          "productDetail.items.temperatureSensor.specifications.accuracyClass",
        value: "IEC 60751 Class A",
      },
      {
        labelKey:
          "productDetail.items.temperatureSensor.specifications.wiringConfiguration",
        value: "3-wire",
      },
      {
        labelKey:
          "productDetail.items.temperatureSensor.specifications.sheathMaterial",
        value: "Stainless Steel 316L",
      },
      {
        labelKey:
          "productDetail.items.temperatureSensor.specifications.processConnection",
        value: "1/2 in NPT",
      },
    ],
    catalog: {
      fa: {
        href: "/catalogs/industrial-temperature-sensor/catalog-fa.pdf",
        fileName: "catalog-fa.pdf",
        labelKey: "productDetail.catalogFile",
      },
      en: {
        href: "/catalogs/industrial-temperature-sensor/catalog-en.pdf",
        fileName: "catalog-en.pdf",
        labelKey: "productDetail.catalogFile",
      },
    },
  },
];
