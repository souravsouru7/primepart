"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduced } from "@/components/ui/useMedia";

/** Photo that widens from a column to the full screen as it arrives. */
export default function GrowPhoto({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clipPath = useTransform(scrollYProgress, [0.08, 0.45], ["inset(0% 5% 0% 42%)", "inset(0% 0% 0% 0%)"]);
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <div ref={ref} className="relative h-[70svh] overflow-hidden lg:h-[105svh]">
      <motion.div style={reduced ? undefined : { clipPath }} className="absolute inset-0 overflow-hidden">
        <motion.div style={reduced ? undefined : { y }} className="absolute -inset-y-[10%] inset-x-0">
          <Image src={src} alt={alt} fill sizes="(max-width: 767px) 200vw, 100vw" className="object-cover" />
        </motion.div>
      </motion.div>
    </div>
  );
}
