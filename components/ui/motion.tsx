"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/** Loads only the parts of Framer Motion the site uses and honours reduced-motion settings. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
