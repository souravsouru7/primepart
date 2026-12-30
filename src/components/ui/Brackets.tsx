"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useReduced } from "./useMedia";

const ease = [0.22, 1, 0.36, 1] as const;

/** A bare bracket edge; size and colour come from the parent. */
export function BracketEdge({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 w-[0.32em] border-y border-current ${
        side === "left" ? "left-0 border-l" : "right-0 border-r"
      }`}
    />
  );
}

/**
 * Flange title: the brackets snap shut like a coupling, then the title
 * slides out between them.
 */
export default function Brackets({
  children,
  className = "",
  tone = "text-[#F7B500]",
}: {
  children: ReactNode;
  className?: string;
  tone?: string;
}) {
  const reduced = useReduced();
  const edge = (side: "left" | "right") => ({
    hidden: { x: side === "left" ? -46 : 46, opacity: 0 },
    shown: { x: 0, opacity: 1, transition: { duration: 0.55, ease } },
  });

  return (
    <motion.span
      initial={reduced ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      className={`relative inline-block px-[0.3em] py-[0.16em] ${className}`}
    >
      <motion.span variants={edge("left")} className={`absolute inset-y-0 left-0 ${tone}`}>
        <BracketEdge side="left" />
      </motion.span>
      <motion.span variants={edge("right")} className={`absolute inset-y-0 right-0 ${tone}`}>
        <BracketEdge side="right" />
      </motion.span>
      <motion.span
        variants={{
          hidden: { clipPath: "inset(-10% 50% -10% 50%)" },
          shown: {
            clipPath: "inset(-10% -5% -10% -5%)",
            transition: { duration: 0.75, delay: 0.22, ease },
          },
        }}
        className="block"
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
