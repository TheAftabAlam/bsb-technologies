import { CtaBand } from "@/components/sections/cta-band";
import { Picture } from "@/components/ui/picture";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/config/company";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "About BSB Technologies | Software Development in Barabanki and Lucknow",
  description:
    "BSB Technologies helps businesses in Uttar Pradesh modernize their operations with websites, mobile apps and customized software. Founded by Aftab Alam.",
  path: "/about/",
});

const beliefs = [
  { title: "Our mission", text: "To help local businesses run better through websites, mobile apps and software that their own staff are comfortable using." },
  { title: "Our vision", text: "A Uttar Pradesh where a school in Barabanki or a clinic in Lucknow has digital tools as good as any large company's." },
  { title: "Our approach", text: "Understand the work first, then design the screens, then write the code. You see progress at every stage, so there are no surprises at the end." },
  { title: "Our philosophy", text: "Simple beats impressive. If a small change to what you already have solves the problem, we'll say so." },
];

export default function AboutPage() {
  return (
    <>
      <section className="shell pb-20 pt-20 lg:pb-32 lg:pt-32">
        <SectionHeading as="h1" title="Good software shouldn't be only for big companies" />
        <div className="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-mist">
            <p className="text-fg">
              {company.name} helps businesses modernize their operations through websites, mobile apps and customized
              software.
            </p>
            <p>
              Many businesses around us are run with skill and long hours, on paper registers, phone calls and memory. That
              works until it doesn&apos;t: a missed appointment, stock that expired on the shelf, a fee nobody followed up.
              The tools to prevent this exist. They&apos;re often too costly, too complicated or built for someone else.
            </p>
            <p>
              We build the version that fits. We work in plain language, explain every cost before it arises, and stay
              through training so that the software is used after it&apos;s launched.
            </p>
          </div>
          <dl className="glass self-start rounded-2xl p-6 sm:p-8">
            {[
              ["Founder", company.founder],
              ["What we do", "Software development and digital transformation"],
              ["Based around", `${company.locations.join(" and ")}, ${company.region}`],
              ["How we start", company.offer],
            ].map(([term, detail]) => (
              <div key={term} className="border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                <dt className="text-sm text-mist">{term}</dt>
                <dd className="mt-1 text-lg font-semibold leading-snug tracking-tight">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="relative h-72 overflow-hidden border-y border-line bg-black sm:h-[26rem] lg:h-[36rem]">
        <Picture name="mark" alt="The BSB mark: a letter B with an S-shaped channel of light running through it" sizes="100vw" className="size-full object-cover" />
      </div>
      <section className="bg-night">
        <div className="shell grid gap-x-16 py-16 sm:grid-cols-2 lg:py-24">
          {beliefs.map((item) => (
            <div key={item.title} className="reveal border-t border-line py-8">
              <h2 className="title-md">{item.title}</h2>
              <p className="mt-3 max-w-lg text-lg leading-relaxed text-mist">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-6 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-28">
        <h2 className="title-lg reveal">Digital tools within reach</h2>
        <div className="reveal space-y-5 text-lg leading-relaxed text-mist">
          <p>
            Cost can stop a small business from going digital, so we start with ₹0 upfront development fee. The
            project still has a price. We discuss it openly, along with milestones, hosting, domain and any third-party
            costs, before work begins.
          </p>
          <p>
            Accessible also means usable. We design for ordinary phones, slow connections and people who have never used
            business software before.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
