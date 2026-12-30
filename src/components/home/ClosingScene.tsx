"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { BracketEdge } from "@/components/ui/Brackets";
import { useMedia, useReduced } from "@/components/ui/useMedia";
import { heroImage } from "./home-data";

/** The opening in reverse: the photo closes back between the two words. */
export default function ClosingScene() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const wide = useMedia("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const t = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);

  // Matches the opening: photo frame, word gap and title size.
  const [insetY, insetX, scale, shiftLeft, shiftRight] = wide
    ? [36, 38, 0.36, 42, 32]
    : [40, 32, 0.43, 50, 41];
  const at = (value: number) => (reduced ? 1 : value);
  const clipPath = useTransform(
    t,
    (value) => `inset(${at(value) * insetY}% ${at(value) * insetX}% round ${at(value) * 14}px)`,
  );
  const titleScale = useTransform(t, (value) => 1 + at(value) * (scale - 1));
  const left = useTransform(t, (value) => `${-shiftLeft * at(value)}vw`);
  const right = useTransform(t, (value) => `${shiftRight * at(value)}vw`);

  return (
    <section
      ref={ref}
      aria-hidden
      className={`relative bg-[#070B10] text-white ${reduced ? "h-[70svh]" : "h-[210svh]"}`}
    >
      <div className={`sticky top-0 flex w-full items-center justify-center overflow-hidden ${reduced ? "h-[70svh]" : "h-[100svh]"}`}>
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <Image src={heroImage} alt="" fill sizes="max(100vw, 178vh)" className="object-cover object-[17%_50%] lg:object-center" />
          <div className="absolute inset-0 bg-[#070B10]/25" />
        </motion.div>
        <motion.div
          style={{ scale: titleScale }}
          className="relative flex text-[18.2vw] font-light uppercase leading-none tracking-[-0.055em]"
        >
          <motion.span style={{ x: left }} className="relative py-[0.1em] pl-[0.14em]">
            <span className="absolute inset-y-0 left-0 text-[0.45em]"><BracketEdge side="left" /></span>
            Prime
          </motion.span>
          <motion.span style={{ x: right }} className="relative py-[0.1em] pr-[0.18em]">
            Part
            <span className="absolute inset-y-0 right-0 text-[0.45em]"><BracketEdge side="right" /></span>
          </motion.span>
        </motion.div>
        <p className="absolute bottom-[14%] text-[17px] text-white/80">Quality at your doorstep</p>
      </div>
    </section>
  );
}
