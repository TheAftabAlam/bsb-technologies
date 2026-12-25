import type { RequiredService } from "@/lib/enquiry";

/** Icon names map to components/ui/service-icon.tsx */
export type Service = {
  slug: string;
  title: string;
  icon:
    | "website"
    | "ecommerce"
    | "mobile"
    | "custom"
    | "management"
    | "dashboard"
    | "billing"
    | "booking"
    | "automation"
    | "support";
  /** One or two sentences for cards. */
  summary: string;
  /** Longer explanation for the Services page. */
  detail: string;
  features: string[];
  /** Which option the enquiry form selects. */
  formService: RequiredService;
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    icon: "website",
    summary:
      "A fast, professional website that explains what you do and gives customers an easy way to reach you.",
    detail:
      "We plan the pages around the questions your customers already ask: what you offer, where you are, what it costs and how to get in touch. The site is built to load quickly on a phone and to be found by people searching nearby.",
    features: ["Mobile-first pages", "Search-friendly structure", "Enquiry forms", "Easy content updates"],
    formService: "Website",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    icon: "ecommerce",
    summary: "An online store with your catalogue, cart and checkout, set up for how you already sell and deliver.",
    detail:
      "From a small catalogue with order requests to a full store with online payments, we match the setup to your stock, delivery area and margins. Payment gateway charges are explained before you choose one.",
    features: ["Product catalogue", "Cart and checkout", "Payment gateway setup", "Order tracking"],
    formService: "E-commerce",
  },
  {
    slug: "android-app-development",
    title: "Android Mobile App Development",
    icon: "mobile",
    summary: "Android apps for your customers, students or staff, designed for everyday phones and patchy networks.",
    detail:
      "We design the app around the one or two things people will open it for every week, then build and test it on ordinary Android phones. We also guide you through publishing on the Play Store.",
    features: ["Customer and staff apps", "Push notifications", "Works on budget phones", "Play Store guidance"],
    formService: "Mobile application",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: "custom",
    summary: "Software shaped around the way your business runs, for work that ready-made products don't fit.",
    detail:
      "If you're bending your process to suit a generic product, or running it across five spreadsheets, we can build something that fits. We start by mapping the work as it happens today.",
    features: ["Built around your process", "User roles and permissions", "Import from spreadsheets", "Reports you can use"],
    formService: "Custom software",
  },
  {
    slug: "business-management-software",
    title: "Business Management Software",
    icon: "management",
    summary: "One place for customers, staff, orders and payments, so you stop checking registers and chat threads.",
    detail:
      "Bring daily operations into one system: who owes what, what's pending, who is on duty and what was sold. Each person sees only the parts they need.",
    features: ["Customer records", "Staff and task tracking", "Payment follow-ups", "Daily summary"],
    formService: "Custom software",
  },
  {
    slug: "admin-dashboard-development",
    title: "Admin Dashboard Development",
    icon: "dashboard",
    summary: "Clear dashboards that turn the data you already have into numbers you can act on each morning.",
    detail:
      "We connect to your existing app, database or spreadsheets and show the handful of figures that matter, with filters and exports for when you need the detail.",
    features: ["Live figures and charts", "Filters and exports", "Role-based access", "Connects to existing data"],
    formService: "Admin dashboard",
  },
  {
    slug: "inventory-and-billing",
    title: "Inventory and Billing Software",
    icon: "billing",
    summary: "Create bills in seconds, watch stock fall as you sell, and know what to reorder before it runs out.",
    detail:
      "Billing and stock share one record, so a sale updates both. Add low-stock and expiry alerts, supplier records and invoice formats that suit your shop.",
    features: ["Quick billing counter", "Low-stock alerts", "Expiry tracking", "Sales reports"],
    formService: "Custom software",
  },
  {
    slug: "booking-and-enquiry-systems",
    title: "Booking and Enquiry Systems",
    icon: "booking",
    summary: "Let customers request appointments, tables or rooms online, and answer every enquiry from one list.",
    detail:
      "Visitors pick a time and leave their details. You see each request in one place with its status, so nothing is lost between phone calls and messages.",
    features: ["Appointment requests", "Table and room bookings", "Status for each enquiry", "Reminder options"],
    formService: "Custom software",
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    icon: "automation",
    summary: "Hand repetitive work such as reminders, reports and data entry to software that does it on schedule.",
    detail:
      "Tell us which task eats your week. We look for the simplest reliable way to automate it, often by connecting tools you already use rather than replacing them.",
    features: ["Payment and fee reminders", "Scheduled reports", "Connected tools", "Less manual entry"],
    formService: "Business automation",
  },
  {
    slug: "deployment-and-support",
    title: "Deployment and Technical Support",
    icon: "support",
    summary: "Domain, hosting, launch and staff training, with support options once your software is live.",
    detail:
      "We help you choose hosting and a domain in your own name, put the project live and train the people who will use it. After launch you can choose the level of support you want.",
    features: ["Domain and hosting setup", "Launch checklist", "Staff training", "Post-launch support options"],
    formService: "Other",
  },
];
