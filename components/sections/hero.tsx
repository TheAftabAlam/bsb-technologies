import Link from "next/link";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section className="relative isolate -mt-18 overflow-hidden pt-18">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(48rem_34rem_at_82%_28%,rgb(43_99_246/0.36),transparent_70%),radial-gradient(38rem_30rem_at_62%_78%,rgb(143_107_255/0.24),transparent_70%),radial-gradient(26rem_18rem_at_96%_64%,rgb(98_218_244/0.16),transparent_70%)]" />
        <div className="grid-lines absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-ink" />
      </div>

      <div className="shell grid items-center gap-x-10 gap-y-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:pb-28 lg:pt-20">
        <div>
          <p className="inline-flex rounded-xl border border-line-strong bg-raised/60 px-4 py-2 text-sm font-medium leading-snug">
            Start your digital transformation with ₹0 upfront development fee.
          </p>
          <h1 className="title-xl mt-7">
            We Build <span className="text-lit">Digital Solutions</span> That Grow Your Business.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            From professional websites and mobile applications to customized business management software, BSB
            Technologies helps businesses go digital with complete guidance and zero upfront development fees.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact/#enquiry" className="btn btn-primary">Book a Free Consultation</Link>
            <Link href="/services/" className="btn btn-ghost">Explore Our Services</Link>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-mist">
            Project price, milestones, hosting and domain costs are agreed with you before work begins.
          </p>
        </div>
        <div className="lg:-mr-24 xl:-mr-36">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
