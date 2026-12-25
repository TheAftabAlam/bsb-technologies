import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { company, contact } from "@/config/company";
import { navigation } from "@/config/navigation";
import { services } from "@/data/services";

const linkClass = "inline-block py-1 text-mist transition-colors hover:text-fg";

export function Footer() {
  const direct = [
    contact.email && { ...contact.email, external: false },
    contact.phone && { ...contact.phone, external: false },
    contact.whatsapp && { label: "WhatsApp", href: contact.whatsapp.href, external: true },
    ...contact.social.map((item) => ({ ...item, external: true })),
  ].filter((item) => item !== null);

  return (
    <footer className="border-t border-line bg-night">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.4fr_0.8fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-5 text-lg font-semibold tracking-tight">{company.tagline}</p>
          <p className="mt-2 leading-relaxed text-mist">
            Websites, apps and business software for organisations in {company.locations.join(", ")} and across{" "}
            {company.region}.
          </p>
        </div>
        <nav aria-label="Services">
          <h2 className="mb-3 text-base font-semibold tracking-normal">Services</h2>
          <ul className="text-[0.95rem]">
            {services.slice(0, 7).map((service) => (
              <li key={service.slug}>
                <Link href={`/services/#${service.slug}`} className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="mb-3 text-base font-semibold tracking-normal">Company</h2>
          <ul className="text-[0.95rem]">
            {navigation.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy/" className={linkClass}>
                Privacy policy
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-base font-semibold tracking-normal">Get in touch</h2>
          <ul className="text-[0.95rem]">
            <li>
              <Link href="/contact/#enquiry" className={linkClass}>
                Request a consultation
              </Link>
            </li>
            {direct.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`${linkClass} break-all`} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="py-1 text-mist">
              {company.locations.join(" and ")}, {company.region}, {company.country}
            </li>
          </ul>
        </div>
      </div>
      <div className="shell border-t border-line py-6 text-sm text-mist">
        © {new Date().getFullYear()} {company.name}. Founded by {company.founder}.
      </div>
    </footer>
  );
}
