import type { BusinessCategory, RequiredService } from "@/lib/enquiry";

/**
 * Add a project by adding an entry here.
 * - For an interactive demo, set `demo` to a key registered in components/demos/index.tsx.
 * - For a real client project, set `label: "Client Project"`, leave out `demo`, and add
 *   `image` (a file in /public/images) and `liveUrl`. Get the client's permission first.
 */
export type Project = {
  slug: string;
  title: string;
  label: "Concept Demo" | "Product Demo" | "Client Project";
  category: string;
  summary: string;
  description: string;
  /** What a visitor can try in the demo. */
  highlights: string[];
  technology: string[];
  demo?: "school" | "clinic" | "pharmacy" | "analytics" | "store" | "mobile";
  image?: { src: string; alt: string };
  liveUrl?: string;
  formService: RequiredService;
  formCategory?: BusinessCategory;
};

export const projects: Project[] = [
  {
    slug: "school-management",
    title: "School Management System",
    label: "Concept Demo",
    category: "Education",
    summary: "Attendance, fees, admissions and notices on one screen for the school office.",
    description:
      "A concept for a mid-sized school. The office can mark attendance by class, see which fees are pending, move admission enquiries forward and publish notices to parents.",
    highlights: [
      "Search the student list and mark attendance",
      "Record a pending fee payment",
      "Move an admission enquiry to the next stage",
      "Publish a notice",
    ],
    technology: ["Next.js", "TypeScript", "PostgreSQL", "Android"],
    demo: "school",
    formService: "School management system",
    formCategory: "School",
  },
  {
    slug: "clinic-appointments",
    title: "Clinic Appointment System",
    label: "Concept Demo",
    category: "Healthcare",
    summary: "A day view for the front desk, with doctors, time slots and the status of every booking.",
    description:
      "A concept for a multi-doctor clinic. Reception picks a doctor and a day, books an open slot and updates each patient from booked to checked in to completed.",
    highlights: [
      "Switch between the calendar, dashboard and patient list",
      "Pick a doctor and book an open time slot",
      "Update a patient's booking status",
    ],
    technology: ["React", "Node.js", "PostgreSQL", "SMS gateway"],
    demo: "clinic",
    formService: "Clinic management system",
    formCategory: "Clinic",
  },
  {
    slug: "medical-store",
    title: "Medical Store Management System",
    label: "Concept Demo",
    category: "Pharmacy",
    summary: "Counter billing linked to live stock, with alerts for low quantities and short expiry dates.",
    description:
      "A concept for a neighbourhood medical store. Adding an item to a bill reserves it from stock, completing the bill updates the day's sales, and items close to expiry are flagged early.",
    highlights: [
      "Search medicines and add them to a bill",
      "Complete the bill and see stock drop",
      "Review expiry and low-stock alerts",
    ],
    technology: ["React", "Node.js", "PostgreSQL", "Thermal printing"],
    demo: "pharmacy",
    formService: "Medical store management system",
    formCategory: "Medical store",
  },
  {
    slug: "business-analytics",
    title: "Business Analytics Dashboard",
    label: "Concept Demo",
    category: "Business operations",
    summary: "Revenue, orders and customers for the week, month or quarter, with a live activity list.",
    description:
      "A concept for an owner who wants the whole business on one page. Change the period and every figure, chart and order summary follows.",
    highlights: [
      "Switch between week, month and quarter",
      "Inspect any bar in the revenue chart",
      "Filter orders by status",
    ],
    technology: ["Next.js", "TypeScript", "PostgreSQL", "REST API"],
    demo: "analytics",
    formService: "Admin dashboard",
  },
  {
    slug: "ecommerce-storefront",
    title: "E-commerce Storefront",
    label: "Concept Demo",
    category: "Retail",
    summary: "A small handloom store with a catalogue, product pages, a cart and a checkout you can walk through.",
    description:
      "A concept for a boutique that sells online across India. Browse the catalogue, open a product, choose a size and go through the checkout. No payment is taken and nothing is sent.",
    highlights: [
      "Filter the catalogue",
      "Open a product and choose a size",
      "Edit the cart and try the checkout",
    ],
    technology: ["Next.js", "Tailwind CSS", "Payment gateway", "Inventory API"],
    demo: "store",
    formService: "E-commerce",
    formCategory: "Retail shop",
  },
  {
    slug: "mobile-app",
    title: "Mobile Application Preview",
    label: "Concept Demo",
    category: "Home services",
    summary: "An Android app for booking home repairs, from sign-in to a requested visit.",
    description:
      "A concept for a local home-services company. Customers sign in with a phone number, choose a service and time, and follow the request from their home screen.",
    highlights: [
      "Sign in with the sample number",
      "Read and clear notifications",
      "Request a service visit",
    ],
    technology: ["Kotlin", "Jetpack Compose", "Firebase", "REST API"],
    demo: "mobile",
    formService: "Mobile application",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
