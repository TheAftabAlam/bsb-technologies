export const navigation = [
  { label: "Solutions", href: "/solutions/", menu: "solutions" },
  { label: "Industries", href: "/industries/", menu: "industries" },
  { label: "Products", href: "/products/" },
  { label: "About Us", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

/** "Book a Demo" opens the enquiry form with the request already written in. */
export const demoHref = "/contact/?about=a%20product%20demo#enquiry";
