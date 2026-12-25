"use client";

import { ChevronLeft, ChevronRight, Compass, GraduationCap, IndianRupee, MessagesSquare, Rocket, SlidersHorizontal } from "lucide-react";
import { useRef } from "react";
import { reasons } from "@/data/content";

const icons = [SlidersHorizontal, Compass, IndianRupee, Rocket, GraduationCap, MessagesSquare];

/** Row of large cards, three to a screen, that slides sideways. */
export function Why() {
  const track = useRef<HTMLUListElement>(null);
  const slide = (direction: 1 | -1) => {
    const list = track.current;
    const card = list?.firstElementChild as HTMLElement | null;
    if (list && card) list.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: "smooth" });
  };
  const arrow = "grid size-12 place-items-center rounded-full border border-line-strong transition-colors hover:border-white";
  return (
    <section className="bg-night py-[70px]" aria-labelledby="why-title">
      <div className="mx-auto w-full max-w-(--container) px-2.5 min-[1300px]:px-0">
        <h2 id="why-title" className="title-xl text-metal text-center">Why BSB Technologies</h2>
        <ul ref={track} tabIndex={0} aria-label="Reasons to choose BSB Technologies" className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] md:mt-[70px]">
          {reasons.map((reason, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li key={reason.title} className="w-full shrink-0 snap-start overflow-hidden rounded-2xl bg-[linear-gradient(90deg,rgb(0_113_188/0.5),rgb(245_107_250/0.5)_17%)] md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
                <div className="flex h-full min-h-[22rem] flex-col bg-black/75 p-6 md:min-h-[27rem] lg:px-10 lg:py-[30px]">
                  <Icon aria-hidden="true" className="size-12 text-white" strokeWidth={1.25} />
                  <h3 className="title-md mt-auto text-soft">{reason.title}</h3>
                  <p className="mt-4 leading-[1.6] text-white/75">{reason.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex justify-center gap-3">
          <button type="button" className={arrow} onClick={() => slide(-1)} aria-label="Previous reasons"><ChevronLeft aria-hidden="true" className="size-5" /></button>
          <button type="button" className={arrow} onClick={() => slide(1)} aria-label="More reasons"><ChevronRight aria-hidden="true" className="size-5" /></button>
        </div>
      </div>
    </section>
  );
}
