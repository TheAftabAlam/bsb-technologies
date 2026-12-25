"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Fixed corner cue: a mouse that says "Scroll Down", then a "Go to Top" button at the end of the page. */
export function ScrollCue() {
  const pathname = usePathname();
  const [state, setState] = useState<"none" | "down" | "top">("none");

  useEffect(() => {
    const update = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      // Step aside while the enquiry form is on screen, so nothing sits on top of it.
      const form = document.getElementById("enquiry")?.getBoundingClientRect();
      const formShown = Boolean(form && form.top < window.innerHeight && form.bottom > 0);
      setState(room < 200 || formShown ? "none" : window.scrollY > room - 500 ? "top" : "down");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  if (state === "none") return null;
  const place = "fixed bottom-23 right-6 z-40 flex flex-col items-center gap-2 text-xs font-medium";
  if (state === "top") {
    return (
      <button type="button" onClick={() => window.scrollTo({ top: 0 })} className={`${place} transition-transform duration-300 hover:scale-105`}>
        <span className="grid size-6 place-items-center rounded-full bg-white text-black"><ArrowUp aria-hidden="true" className="size-4" /></span>
        Go to Top
      </button>
    );
  }
  // Hidden on phones, where it would sit on top of the text.
  return (
    <div aria-hidden="true" className={`${place} pointer-events-none max-md:hidden`}>
      <span className="flex h-12 w-8 justify-center rounded-full border-2 border-white pt-2"><span className="wheel h-3 w-0.5 rounded-full bg-white" /></span>
      Scroll Down
    </div>
  );
}
