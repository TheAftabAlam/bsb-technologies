import type { BusinessCategory, RequiredService } from "@/lib/enquiry";

export type Industry = {
  slug: string;
  title: string;
  /** One line for the menu and page headings. */
  line: string;
  /** Image name in /public/images, without size or extension. */
  image: string;
  imageAlt: string;
  challenges: string[];
  solutions: string[];
  cta: string;
  formCategory: BusinessCategory;
  formService?: RequiredService;
  /** Slug of a related demo in data/products.ts */
  product?: string;
};

export const industries: Industry[] = [
  {
    slug: "education",
    title: "Education",
    line: "Schools and coaching institutes that run on more than registers.",
    image: "education",
    imageAlt: "Illustration of a graduation cap on a stack of books",
    challenges: [
      "Fees followed up by phone, one parent at a time",
      "Attendance kept in registers nobody can search",
      "Admission enquiries lost between visits",
    ],
    solutions: ["School website and online admissions", "Attendance and fee management", "Parent portal, homework and notices", "Android application"],
    cta: "Discuss your school",
    formCategory: "School",
    formService: "School management system",
    product: "school-management",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    line: "Clinics and hospitals where patients find the right doctor and time.",
    image: "healthcare",
    imageAlt: "Illustration of a glass medical cross with a stethoscope",
    challenges: [
      "Crowded waiting rooms with no clear order",
      "Appointments split between calls and paper",
      "Patients unsure which doctor is available",
    ],
    solutions: ["Doctor profiles and clinic website", "Appointment booking and scheduling", "Front-desk dashboard", "Patient enquiries in one list"],
    cta: "Discuss your clinic",
    formCategory: "Clinic",
    formService: "Clinic management system",
    product: "clinic-appointments",
  },
  {
    slug: "pharmacy",
    title: "Pharmacy",
    line: "Medical stores that bill quickly and catch expiry dates early.",
    image: "pharmacy",
    imageAlt: "Illustration of capsules beside a medicine bottle",
    challenges: ["Stock that expires unnoticed on the shelf", "Slow billing at busy hours", "Reordering from memory"],
    solutions: ["Billing linked to live stock", "Expiry and low-stock alerts", "Medicine catalogue and prescription upload", "Delivery requests and customer rewards"],
    cta: "Discuss your medical store",
    formCategory: "Medical store",
    formService: "Medical store management system",
    product: "medical-store",
  },
  {
    slug: "retail",
    title: "Retail & Distribution",
    line: "Shops and wholesalers who want to know what sold and what's left.",
    image: "retail",
    imageAlt: "Illustration of cartons in a warehouse aisle",
    challenges: ["Stock counts that never match the books", "Orders scattered across calls and chats", "No clear view of daily sales"],
    solutions: ["Inventory and billing", "Online catalogue and store", "WhatsApp enquiries and order management", "Sales dashboard"],
    cta: "Discuss your business",
    formCategory: "Retail shop",
    formService: "E-commerce",
    product: "ecommerce-storefront",
  },
  {
    slug: "hospitality",
    title: "Restaurants & Hospitality",
    line: "Restaurants and hotels with tables, rooms and orders on one screen.",
    image: "hospitality",
    imageAlt: "Illustration of a serving dish with a raised silver cover",
    challenges: ["Reservations taken in a notebook", "Menus that are out of date the day they're printed", "Room enquiries answered too late"],
    solutions: ["Digital menu and online ordering", "Table reservations", "Room enquiries and hotel website", "Admin dashboard"],
    cta: "Discuss your restaurant or hotel",
    formCategory: "Restaurant",
  },
  {
    slug: "professional-services",
    title: "Business & Professional Services",
    line: "Consultants, agencies and startups that need to look and run the part.",
    image: "services",
    imageAlt: "Illustration of layered glass panels showing a bar chart",
    challenges: ["Leads that go cold in an inbox", "Clients asking for updates by phone", "An online presence that undersells the work"],
    solutions: ["Website and landing pages", "Lead management", "Client portals and booking", "Custom business software"],
    cta: "Discuss your firm",
    formCategory: "Professional services",
    product: "business-analytics",
  },
];
