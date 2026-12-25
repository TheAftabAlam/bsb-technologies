import type { RequiredService } from "@/lib/enquiry";

export type Solution = {
  slug: string;
  title: string;
  /** A few words for the Solutions menu. */
  menu: string;
  headline: string;
  text: string;
  features: string[];
  /** Which interface components/sections/solution-preview.tsx draws. */
  preview: "website" | "mobile" | "school" | "clinic" | "pharmacy" | "billing" | "store" | "custom" | "automation";
  /** Which option the enquiry form selects. */
  formService: RequiredService;
  /** Slug of a demo in data/products.ts, if there is one to try. */
  product?: string;
};

export const solutions: Solution[] = [
  {
    slug: "business-websites",
    title: "Website Development",
    menu: "Be found, be trusted, be contacted",
    headline: "The first place customers meet you.",
    text: "A fast, professional website that explains what you do, answers the usual questions and gives people an easy way to reach you.",
    features: ["Mobile-first pages", "Search-friendly structure", "Enquiry forms", "Easy content updates"],
    preview: "website",
    formService: "Website",
  },
  {
    slug: "mobile-applications",
    title: "Mobile App Development",
    menu: "Android apps for customers and staff",
    headline: "Your service, one tap away.",
    text: "Android apps designed for everyday phones and patchy networks, built around the one or two things people will open them for every week.",
    features: ["Customer and staff apps", "Push notifications", "Works on budget phones", "Play Store guidance"],
    preview: "mobile",
    formService: "Mobile application",
    product: "mobile-app",
  },
  {
    slug: "school-management-software",
    title: "School Management Software",
    menu: "Admissions, attendance, fees, notices",
    headline: "The whole school office on one screen.",
    text: "Mark attendance, follow up fees, move admissions forward and publish notices to parents without opening a register.",
    features: ["Student records", "Attendance by class", "Fee follow-up", "Notices to parents"],
    preview: "school",
    formService: "School management system",
    product: "school-management",
  },
  {
    slug: "clinic-management-software",
    title: "Clinic Management Software",
    menu: "Appointments, patients, front desk",
    headline: "A calmer front desk.",
    text: "One clear day view for every doctor, with open slots, waiting patients and booking status that the whole desk can see.",
    features: ["Appointment calendar", "Doctor schedules", "Patient list", "Booking status"],
    preview: "clinic",
    formService: "Clinic management system",
    product: "clinic-appointments",
  },
  {
    slug: "medical-store-management-software",
    title: "Medical Store Management Software",
    menu: "Billing, stock and expiry alerts",
    headline: "Bill faster. Waste less stock.",
    text: "Counter billing linked to live stock, with early warnings for medicines that are running low or close to expiry.",
    features: ["Quick billing", "Live stock", "Expiry alerts", "Daily sales"],
    preview: "pharmacy",
    formService: "Medical store management system",
    product: "medical-store",
  },
  {
    slug: "inventory-and-billing",
    title: "Inventory & Billing",
    menu: "Invoices and stock in one record",
    headline: "Every sale updates the shelf.",
    text: "Billing and inventory share one record, so you always know what sold, what's left and what to reorder.",
    features: ["Invoices in your format", "Low-stock alerts", "Supplier records", "Sales reports"],
    preview: "billing",
    formService: "Custom software",
  },
  {
    slug: "e-commerce",
    title: "E-commerce",
    menu: "Catalogue, cart and checkout",
    headline: "A shop that never closes.",
    text: "An online store with your catalogue, cart and checkout, set up for how you already sell and deliver.",
    features: ["Product catalogue", "Cart and checkout", "Payment gateway setup", "Order tracking"],
    preview: "store",
    formService: "E-commerce",
    product: "ecommerce-storefront",
  },
  {
    slug: "custom-business-software",
    title: "Custom Business Software",
    menu: "Dashboards and tools made for you",
    headline: "Built around the way you work.",
    text: "When no ready-made product fits, we design one that does: your steps, your records and your reports, in one place your staff can use.",
    features: ["Admin dashboards", "Your own workflow", "Staff roles and access", "Reports you ask for"],
    preview: "custom",
    formService: "Custom software",
    product: "business-analytics",
  },
  {
    slug: "custom-business-automation",
    title: "Business Automation",
    menu: "Reminders, bookings, reports",
    headline: "Let software do the repeating.",
    text: "Reminders, reports, bookings and data entry that run on schedule, plus dashboards that bring your numbers together.",
    features: ["Payment and fee reminders", "Booking systems", "Admin dashboards", "Connected tools"],
    preview: "automation",
    formService: "Business automation",
  },
];
