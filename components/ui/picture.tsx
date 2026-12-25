import { asset } from "@/lib/site";

/** One of our rendered images, in two sizes. Pass alt="" when nearby text already says what it shows. */
export function Picture({ name, alt, sizes, className = "", eager = false }: { name: string; alt: string; sizes: string; className?: string; eager?: boolean }) {
  return (
    // next/image can't make smaller versions in a static export, so the sizes are prepared in advance.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/images/${name}-1400.webp`)}
      srcSet={`${asset(`/images/${name}-700.webp`)} 700w, ${asset(`/images/${name}-1400.webp`)} 1400w`}
      sizes={sizes}
      width={1400}
      height={1050}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
