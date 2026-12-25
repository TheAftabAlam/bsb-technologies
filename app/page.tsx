import { Consultation } from "@/components/sections/consultation";
import { CtaBand } from "@/components/sections/cta-band";
import { DemoBanner } from "@/components/sections/demo-banner";
import { Figures } from "@/components/sections/figures";
import { Hero } from "@/components/sections/hero";
import { IndustryShowcase } from "@/components/sections/industry-showcase";
import { ProductExperience } from "@/components/sections/product-experience";
import { SolutionsPanel } from "@/components/sections/solutions-panel";
import { Statement } from "@/components/sections/statement";
import { Why } from "@/components/sections/why";
import { Ticker } from "@/components/ui/ticker";
import { company } from "@/config/company";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "BSB Technologies | Website and Software Development in Lucknow and Barabanki",
  description:
    "Websites, mobile applications and customized business software for schools, clinics, pharmacies, retailers and restaurants in Lucknow, Barabanki and Uttar Pradesh.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />

      <section className="pb-16 pt-16 lg:pb-12 lg:pt-40" aria-labelledby="industries-title">
        <div className="px-4 md:px-24 lg:px-42">
          <p className="label mb-4">Industries We Serve</p>
          <h2 id="industries-title" className="title-lg text-metal max-w-[488px]">Industry Verticals We Serve</h2>
        </div>
        <div className="my-16"><IndustryShowcase /></div>
        <Ticker slow>
          {[0, 1].map((key) => (
            <span key={key} aria-hidden={key > 0 || undefined} className="text-outline whitespace-nowrap pr-24 text-(length:--ticker-size) font-bold leading-none tracking-[0.05em]">BSB Technologies: {company.tagline}</span>
          ))}
        </Ticker>
      </section>

      <SolutionsPanel />
      <Figures />

      <section className="px-2 py-4 md:py-12" aria-labelledby="products-title">
        <div className="glass px-3 py-12 md:px-4 md:py-16">
          <h2 id="products-title" className="title-panel text-metal text-center">Product Experience</h2>
          <p className="mx-auto mb-12 mt-4 max-w-xl text-center text-mist">Working concept demos with fictional data. Click anything: nothing you do here is sent or saved.</p>
          <ProductExperience />
        </div>
      </section>

      <CtaBand href="#enquiry" demo={false} />
      <Why />
      <DemoBanner />
      <Consultation />
    </>
  );
}
