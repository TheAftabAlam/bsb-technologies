import { Consultation } from "@/components/sections/consultation";
import { Faq } from "@/components/sections/faq";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Book a Free Consultation | BSB Technologies, Lucknow and Barabanki",
  description:
    "Tell BSB Technologies about your website, app or business software project and request a meeting by phone, video or in person in Lucknow or Barabanki.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <Consultation as="h1" />
      <section className="border-t border-line bg-night">
        <div className="shell grid gap-x-16 gap-y-10 py-20 lg:grid-cols-[1fr_1.5fr] lg:py-32">
          <SectionHeading title="Questions people ask first" />
          <Faq />
        </div>
      </section>
    </>
  );
}
