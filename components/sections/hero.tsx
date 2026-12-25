import Link from "next/link";
import { demoHref } from "@/config/navigation";
import { company } from "@/config/company";
import { Silk } from "./silk";

export function Hero() {
  return (
    <section className="relative isolate mb-8 flex min-h-[27rem] items-center justify-center overflow-hidden bg-[radial-gradient(50%_45%_at_50%_70%,rgb(0_113_178/0.35),transparent)] py-14 md:min-h-screen">
      <Silk className="absolute inset-0 -z-10 size-full" />
      <div className="flex flex-col items-center gap-4 px-4 text-center md:gap-6">
        <p className="label">{company.name}</p>
        <h1 className="title-hero text-metal max-w-[1180px] text-balance">Smart Digital Solutions for Your Business.</h1>
        <p className="lead mb-2 max-w-[58rem] text-balance md:mb-6">
          Custom websites, mobile applications and business management software designed for your operations.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row md:gap-6">
          <Link href={demoHref} className="btn btn-primary btn-lg">Book a Demo</Link>
          <Link href="/solutions/" className="btn btn-ghost btn-lg">Explore Solutions</Link>
        </div>
      </div>
    </section>
  );
}
