"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduced } from "@/components/ui/useMedia";

/** Two navy plates that slide apart as the parent section arrives. */
export default function PistonReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "start 12%"],
  });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-101%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", "101%"]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-10 overflow-hidden ${reduced ? "hidden" : ""}`}
    >
      <motion.div
        style={{ x: left }}
        className="absolute inset-y-0 left-0 w-[50.1%] border-r-2 border-[#F7B500] bg-[linear-gradient(90deg,#070B10,#121B26)]"
      >
        <Bolts side="right-5" />
      </motion.div>
      <motion.div
        style={{ x: right }}
        className="absolute inset-y-0 right-0 w-[50.1%] border-l-2 border-[#F7B500] bg-[linear-gradient(270deg,#070B10,#121B26)]"
      >
        <Bolts side="left-5" />
      </motion.div>
    </div>
  );
}

function Bolts({ side }: { side: string }) {
  return (
    <span className={`absolute inset-y-0 flex flex-col gap-24 pt-12 ${side}`}>
      {Array.from({ length: 9 }, (_, index) => (
        <span
          key={index}
          className="h-3.5 w-3.5 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#5B6B80,#1B2634_70%)]"
        />
      ))}
    </span>
  );
}
