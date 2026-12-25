import type { BusinessCategory, RequiredService } from "@/lib/enquiry";

export type Industry = {
  slug: string;
  /** Short label for the selector. */
  label: string;
  title: string;
  summary: string;
  solutions: string[];
  /** Which preview components/sections/industry-preview.tsx draws. */
  preview: "school" | "clinic" | "pharmacy" | "restaurant" | "retail" | "startup";
  cta: string;
  formCategory: BusinessCategory;
  formService?: RequiredService;
  /** Slug of a related demo in data/portfolio.ts */
  demo?: string;
};

export const industries: Industry[] = [
  {
    slug: "schools",
    label: "Schools and coaching",
    title: "Schools and coaching institutes",
    summary:
      "Take admissions, attendance and fees off paper, and keep parents informed without another round of phone calls.",
    solutions: [
      "Professional school website",
      "Online admissions",
      "Student attendance",
      "Fee management",
      "Parent portal",
      "Homework and notices",
      "Android application",
    ],
    preview: "school",
    cta: "Discuss your school",
    formCategory: "School",
    formService: "School management system",
    demo: "school-management",
  },
  {
    slug: "clinics",
    label: "Clinics and hospitals",
    title: "Clinics and hospitals",
    summary:
      "Help patients find the right doctor and ask for a time slot, while the front desk works from one clear list.",
    solutions: [
      "Doctor profiles",
      "Appointment booking",
      "Patient enquiries",
      "Clinic management dashboard",
      "Appointment scheduling",
      "Hospital information website",
    ],
    preview: "clinic",
    cta: "Discuss your clinic",
    formCategory: "Clinic",
    formService: "Clinic management system",
    demo: "clinic-appointments",
  },
  {
    slug: "pharmacies",
    label: "Medical stores",
    title: "Medical stores and pharmacies",
    summary: "Bill faster at the counter, catch short-dated stock early and accept delivery requests from regulars.",
    solutions: [
      "Medicine catalogue",
      "Prescription upload",
      "Inventory management",
      "Billing software",
      "Expiry tracking",
      "Delivery requests",
      "Customer rewards",
    ],
    preview: "pharmacy",
    cta: "Discuss your medical store",
    formCategory: "Medical store",
    formService: "Medical store management system",
    demo: "medical-store",
  },
  {
    slug: "restaurants",
    label: "Restaurants and hotels",
    title: "Restaurants and hotels",
    summary: "Put your menu, tables and rooms online, and keep every order and reservation on one screen.",
    solutions: [
      "Digital menu",
      "Table reservations",
      "Online ordering",
      "Room enquiries",
      "Business website",
      "Admin dashboard",
    ],
    preview: "restaurant",
    cta: "Discuss your restaurant",
    formCategory: "Restaurant",
  },
  {
    slug: "retail",
    label: "Retail and wholesale",
    title: "Retail and wholesale businesses",
    summary: "Show your products online, answer enquiries on WhatsApp and know exactly what's left on the shelf.",
    solutions: [
      "Product catalogue",
      "Inventory management",
      "Billing",
      "WhatsApp enquiries",
      "Order management",
      "Sales dashboard",
    ],
    preview: "retail",
    cta: "Discuss your shop",
    formCategory: "Retail shop",
    demo: "ecommerce-storefront",
  },
  {
    slug: "startups",
    label: "Startups and services",
    title: "Startups and professional services",
    summary: "Launch a credible first version, collect leads properly and give clients a portal of their own.",
    solutions: [
      "Landing pages",
      "Lead management",
      "Customer portals",
      "Booking systems",
      "Custom business software",
    ],
    preview: "startup",
    cta: "Discuss your idea",
    formCategory: "Startup",
    demo: "business-analytics",
  },
];
