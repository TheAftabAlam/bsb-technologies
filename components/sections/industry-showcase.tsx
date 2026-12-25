import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Picture } from "@/components/ui/picture";
import { industries } from "@/data/industries";

type Look = "tall" | "dark" | "light";
const looks: Record<string, Look> = {
  education: "tall", healthcare: "dark", retail: "light", pharmacy: "tall", hospitality: "dark", "professional-services": "light",
};
/** Order that fills the grid: tall, 2 + 1, 1 + 2, tall. */
const order = ["education", "healthcare", "retail", "pharmacy", "hospitality", "professional-services"];

const style: Record<Look, { card: string; image: string }> = {
  tall: {
    card: "min-h-[17rem] md:row-span-3 bg-[linear-gradient(135deg,#0071c2,#f56bfa)]",
    image: "h-[66%] w-full [mask-image:linear-gradient(#000_30%,transparent)]",
  },
  dark: {
    card: "min-h-[17rem] md:min-h-[21rem] md:row-span-2 bg-[linear-gradient(in_oklab,#1f1f1f,rgb(132_132_132/0.45))]",
    image: "h-[76%] w-full [mask-image:linear-gradient(#000_35%,transparent)]",
  },
  light: {
    card: "min-h-[10rem] bg-[linear-gradient(135deg,#f8fbff,#f1ddff)] text-[#140f29]",
    image: "right-4 top-4 h-20 w-28 rounded-xl",
  },
};

export function IndustryShowcase() {
  return (
    <ul className="grid gap-4 px-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3">
      {order.map((slug) => {
        const industry = industries.find((item) => item.slug === slug)!;
        const look = looks[slug];
        return (
          <li key={slug} className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl p-4 ${style[look].card}`}>
            <Picture
              name={industry.image}
              alt={industry.imageAlt}
              sizes="(min-width: 1024px) 45vw, (min-width: 768px) 60vw, 100vw"
              className={`absolute -z-10 object-cover transition-transform duration-500 ease-glide group-hover:scale-105 ${look === "light" ? "" : "left-0 top-0"} ${style[look].image}`}
            />
            <h3 className={`mb-2 text-lg font-semibold leading-[1.3] ${look === "light" ? "max-w-[56%]" : ""}`}>
              {/* The link covers the whole card. */}
              <Link href={`/industries/#${slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{industry.title}</Link>
            </h3>
            <div className="flex items-end justify-between gap-4">
              <p className={`text-xs ${look === "light" ? "max-w-[230px]" : "max-w-[260px]"}`}>{industry.line}</p>
              <span aria-hidden="true" className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${look === "light" ? "group-hover:bg-[#140f29] group-hover:text-white" : "group-hover:bg-white group-hover:text-black"}`}>
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
