"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useReduced } from "@/components/ui/useMedia";

/** One hydraulic line down the page edge, filling as the page scrolls. */
export default function PressureLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <div ref={ref} className="relative">
      {children}
      {reduced ? null : (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-2 z-20 w-[2px] bg-[#8B95A5]/30 sm:left-3 xl:left-5"
        >
          <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-[#F7B500]" />
        </div>
      )}
    </div>
  );
}
