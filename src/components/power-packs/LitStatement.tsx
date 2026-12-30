"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReduced } from "@/components/ui/useMedia";

/** Large sentence that inks itself in, word by word, with the scroll. */
export default function LitStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 78%", "end 42%"] });
  const words = text.split(" ");

  return (
    <section className="bg-[#FFFCFD] px-6 py-[16svh] text-[#0B0F19] sm:px-10 lg:py-[26svh] xl:px-[5vw]">
      <p ref={ref} className="max-w-[24em] text-[clamp(1.75rem,4.5vw,5rem)] font-light leading-[1.12] tracking-[-0.045em]">
        {reduced ? text : words.map((word, index) => (
          <Word key={index} progress={scrollYProgress} at={index / words.length} span={3 / words.length}>{word}</Word>
        ))}
      </p>
    </section>
  );
}

function Word({ children, progress, at, span }: { children: string; progress: MotionValue<number>; at: number; span: number }) {
  const opacity = useTransform(progress, [at, Math.min(1, at + span)], [0.16, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{" "}</>;
}
