import type { CSSProperties } from "react";

/** Draws its children at a fixed size and scales the result to fit. For decorative previews only. */
export function Stage({
  width,
  height,
  className = "",
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: React.ReactNode;
}) {
  const style = { "--w": `${width}px`, "--ratio": `${width} / ${height}` } as CSSProperties;
  return (
    <div className={`stage ${className}`} style={style} aria-hidden="true" inert>
      <div style={{ width, height }}>{children}</div>
    </div>
  );
}
