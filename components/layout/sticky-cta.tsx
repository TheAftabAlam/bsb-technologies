"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { contact } from "@/config/company";

/** Consultation bar for phones. Appears after the first screen and never covers the contact form. */
export function StickyCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 260;
      // Step aside while a form is on screen, so its own button is never covered.
      const form = document.getElementById("enquiry")?.getBoundingClientRect();
      const formShown = Boolean(form && form.top < window.innerHeight && form.bottom > 0);
      setVisible(window.scrollY > 520 && !nearEnd && !formShown);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  if (pathname.startsWith("/contact") || pathname.startsWith("/privacy")) return null;

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-ink/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link href="/contact/#enquiry" className="btn btn-primary flex-1">
        Book a Free Consultation
      </Link>
      {contact.whatsapp && (
        <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="btn btn-ghost px-3.5!">
          <WhatsAppIcon className="size-5" />
        </a>
      )}
    </div>
  );
}
