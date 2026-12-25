import {
  Blocks,
  Building2,
  CalendarCheck,
  Globe,
  LayoutDashboard,
  ReceiptText,
  Rocket,
  ShoppingBag,
  Smartphone,
  Workflow,
} from "lucide-react";
import type { Service } from "@/data/services";

const icons = {
  website: Globe,
  ecommerce: ShoppingBag,
  mobile: Smartphone,
  custom: Blocks,
  management: Building2,
  dashboard: LayoutDashboard,
  billing: ReceiptText,
  booking: CalendarCheck,
  automation: Workflow,
  support: Rocket,
} satisfies Record<Service["icon"], unknown>;

export function ServiceIcon({ name, className = "size-6" }: { name: Service["icon"]; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} strokeWidth={1.7} aria-hidden="true" />;
}
