import Link from "next/link";

export function CtaBand({
  title = "Tell us what's slowing your business down.",
  text = "Send a short enquiry. We'll read it, get in touch and talk through what would help, before you commit to anything.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="shell pb-24 pt-8 lg:pb-32">
      <div className="reveal relative overflow-hidden rounded-3xl border border-line-strong bg-night px-6 py-14 sm:px-14 sm:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(36rem_24rem_at_92%_10%,rgb(43_99_246/0.55),transparent_70%),radial-gradient(28rem_20rem_at_70%_110%,rgb(143_107_255/0.4),transparent_70%)]" />
        <svg viewBox="0 0 64 64" aria-hidden="true" className="absolute -right-10 top-1/2 hidden w-[30rem] -translate-y-1/2 opacity-30 lg:block">
          <path d="M64 18.75H27a6.625 6.625 0 0 0 0 13.25H34a6.625 6.625 0 0 1 0 13.25H0" fill="none" stroke="#9db8ff" strokeWidth="0.35" />
          <path d="M64 21.250H27a4.125 4.125 0 0 0 0 8.250H34a9.125 9.125 0 0 1 0 18.250H0M64 16.250H27a9.125 9.125 0 0 0 0 18.250H34a4.125 4.125 0 0 1 0 8.250H0" fill="none" stroke="#9db8ff" strokeWidth="0.18" />
        </svg>
        <div className="relative max-w-2xl">
          <h2 className="title-lg">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">{text}</p>
          <Link href="/contact/#enquiry" className="btn btn-primary mt-8">Book a Free Consultation</Link>
        </div>
      </div>
    </section>
  );
}
