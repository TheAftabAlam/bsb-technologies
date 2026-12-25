import { Blocks, CalendarClock, GraduationCap, Pill, ReceiptIndianRupee, ShoppingBag, Smartphone, Globe, Workflow, type LucideIcon } from "lucide-react";
import type { Solution } from "@/data/solutions";

export const solutionIcons: Record<Solution["preview"], LucideIcon> = {
  website: Globe,
  mobile: Smartphone,
  school: GraduationCap,
  clinic: CalendarClock,
  pharmacy: Pill,
  billing: ReceiptIndianRupee,
  store: ShoppingBag,
  custom: Blocks,
  automation: Workflow,
};
