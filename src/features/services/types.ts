import type { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  titleKey: string;
  descriptionKey: string;
  image: string;
  Icon: LucideIcon;
  gridClass: string;
}