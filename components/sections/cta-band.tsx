import Link from "next/link";
import { demoHref } from "@/config/navigation";

/** Centred headline and button over a wide blue-to-pink light. */
export function CtaBand({
  title = "Ready to Digitize Your Business?",
  text,
  button = "Book a Consultation",
  href = "/contact/#enquiry",
  demo = true,
}: {
  title?: string;
  text?: string;
  button?: string;
  href?: string;
  demo?: boolean;
}) {
  return (
    <section className="relative isolate my-12 overflow-x-clip px-4 py-24 lg:my-25">
      <div aria-hidden="true" className="absolute -bottom-10 right-0 -z-10 h-full w-1/2 rounded-full bg-[linear-gradient(145deg,transparent,rgb(0_113_188/0.376),rgb(245_107_250/0.376)_99%)] blur-[72px] md:w-3/5" />
      <div className="flex flex-col items-center gap-6 text-center">
        <h2 className="title-lg text-metal text-balance">{title}</h2>
        {text && <p className="max-w-2xl text-mist">{text}</p>}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link href={href} className="btn btn-primary btn-lg">{button}</Link>
          {demo && <Link href={demoHref} className="btn btn-ghost btn-lg">Book a Demo</Link>}
        </div>
      </div>
    </section>
  );
}
