import {
  Settings2,
  Gauge,
  DraftingCompass,
  PackageSearch,
  Factory,
} from "lucide-react";

import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "equipment-supply",
    titleKey: "servicesList.equipmentSupply",
    descriptionKey: "coreServices.items.equipmentSupply.description",
    image: "/images/services/industrial-equipment-supply.jpeg",
    Icon: Settings2,
    gridClass: "lg:col-span-2",
  },
  {
    id: "instrumentation",
    titleKey: "servicesList.instrumentation",
    descriptionKey: "coreServices.items.instrumentation.description",
    image: "/images/services/instrumentation-control.jpg",
    Icon: Gauge,
    gridClass: "lg:col-span-2",
  },
  {
    id: "engineering",
    titleKey: "servicesList.engineering",
    descriptionKey: "coreServices.items.engineering.description",
    image: "/images/services/engineering-solutions.jpg",
    Icon: DraftingCompass,
    gridClass: "lg:col-span-2",
  },
  {
    id: "procurement",
    titleKey: "servicesList.procurement",
    descriptionKey: "coreServices.items.procurement.description",
    image: "/images/services/procurement-services.jpg",
    Icon: PackageSearch,
    gridClass: "lg:col-span-3",
  },
  {
    id: "project-support",
    titleKey: "servicesList.projectSupport",
    descriptionKey: "coreServices.items.projectSupport.description",
    image: "/images/services/industrial-project-support.jpg",
    Icon: Factory,
    gridClass: "lg:col-span-3",
  },
];