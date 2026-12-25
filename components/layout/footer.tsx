import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { company, contact } from "@/config/company";
import { industries } from "@/data/industries";
import { solutions } from "@/data/solutions";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-3 font-medium md:font-semibold">{title}</h2>
      <ul>{links.map((item) => <li key={item.href}><Link href={item.href} className="inline-block py-1 text-sm leading-4 transition-colors hover:text-blue-lit">{item.label}</Link></li>)}</ul>
    </nav>
  );
}

export function Footer() {
  const row = "flex items-center gap-2 text-sm";
  const icon = "size-4 shrink-0";
  return (
    <footer className="relative isolate overflow-hidden">
      {/* Two soft lights and the name in very large letters, behind everything. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 max-md:hidden">
        <div className="absolute -bottom-2 left-0 h-1/2 w-1/2 rounded-full bg-[linear-gradient(in_oklab,rgb(0_113_178/0.4)_10%,rgb(64_172_244/0.2))] blur-[64px]" />
        <div className="absolute -bottom-2 right-0 h-1/2 w-1/2 rounded-full bg-cyan/20 blur-[64px]" />
        <p className="absolute -bottom-[0.2em] left-1/2 -translate-x-1/2 whitespace-nowrap text-[11.6vw] font-bold leading-none text-white/[0.035]">{company.name}</p>
      </div>
      <div className="flex flex-col gap-16 px-4 pb-16 pt-36 md:flex-row md:px-12 md:pb-36 lg:gap-24 lg:px-24">
        <div className="flex flex-col items-start gap-6 md:flex-1">
          <Logo />
          <p className="max-w-[38rem] text-sm">Websites, mobile applications and customized business software for organisations in {company.locations.join(", ")} and across {company.region}.</p>
          <ul className="space-y-4">
            <li className={row}><MapPin aria-hidden="true" className={icon} />{company.locations.join(" and ")}, {company.region}, {company.country}</li>
            {contact.email && <li><a href={contact.email.href} className={`${row} break-all hover:text-blue-lit`}><Mail aria-hidden="true" className={icon} />{contact.email.label}</a></li>}
            {contact.phone && <li><a href={contact.phone.href} className={`${row} hover:text-blue-lit`}><Phone aria-hidden="true" className={icon} />{contact.phone.label}</a></li>}
            {contact.whatsapp && <li><a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={`${row} hover:text-blue-lit`}><WhatsAppIcon className={icon} />WhatsApp</a></li>}
            {!contact.email && !contact.phone && <li><Link href="/contact/#enquiry" className={`${row} hover:text-blue-lit`}><Mail aria-hidden="true" className={icon} />Send us an enquiry</Link></li>}
          </ul>
          {contact.social.length > 0 && (
            <ul className="flex flex-wrap gap-4 text-sm">
              {contact.social.map((item) => <li key={item.href}><a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-blue-lit">{item.label}</a></li>)}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-8 md:flex-1 md:grid-cols-3">
          <Column title="Solutions" links={solutions.map((item) => ({ label: item.title, href: `/solutions/#${item.slug}` }))} />
          <Column title="Industries" links={industries.map((item) => ({ label: item.title, href: `/industries/#${item.slug}` }))} />
          <Column title="Company" links={[{ label: "About Us", href: "/about/" }, { label: "Products", href: "/products/" }, { label: "Contact", href: "/contact/" }, { label: "Privacy Policy", href: "/privacy/" }]} />
        </div>
      </div>
      <p className="px-4 pb-6 text-xs text-mist md:px-12 lg:px-24">© {new Date().getFullYear()} {company.name}. Founded by {company.founder}.</p>
    </footer>
  );
}
