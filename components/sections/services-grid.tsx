import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/data/services";
import { enquiryHref } from "@/lib/enquiry";
import { ServiceArt } from "./service-art";

const illustrated = new Set(["website", "ecommerce", "dashboard", "billing"]);

/** Ten services at two sizes. The illustrated ones are what local businesses ask about first. */
export function ServicesGrid() {
  return (
    <ul className="grid gap-4 md:grid-cols-6">
      {services.map((service) => {
        const large = illustrated.has(service.icon);
        return (
          <li
            key={service.slug}
            className={`glass reveal group flex flex-col rounded-2xl transition-[border-color,background-color] duration-300 hover:border-line-strong hover:bg-raised/70 ${
              large ? "md:col-span-3" : "md:col-span-3 lg:col-span-2"
            }`}
          >
            {large && (
              <div className="mx-6 mt-6 overflow-hidden rounded-xl border border-line bg-[linear-gradient(160deg,rgb(43_99_246/0.26),rgb(143_107_255/0.14))] px-6 pb-6 pt-5 sm:px-16">
                <div className="translate-y-2 transition-transform duration-500 ease-glide group-hover:translate-y-0">
                  <ServiceArt name={service.icon} />
                </div>
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              {!large && (
                <span className="mb-5 grid size-12 place-items-center rounded-xl border border-line bg-blue/15 text-blue-lit transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                  <ServiceIcon name={service.icon} />
                </span>
              )}
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-2.5 leading-relaxed text-mist">{service.summary}</p>
              <ul className="mt-4 mb-5 grid gap-x-5 gap-y-1.5 text-[0.93rem] sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[0.58em] h-0.5 w-2.5 shrink-0 rounded-full bg-cyan" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={enquiryHref({ service: service.formService, about: service.title })}
                className="mt-auto inline-flex min-h-11 items-center gap-1 self-start font-semibold text-blue-lit transition-colors hover:text-fg"
              >
                Enquire About This Service
                <span className="sr-only">: {service.title}</span>
                <ChevronRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
