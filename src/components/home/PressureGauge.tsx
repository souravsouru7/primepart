"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

const TICKS = 25;
const SWEEP = 240;

/** Dial whose needle reads how far down the page the visitor is. */
export default function PressureGauge({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 14 });
  const rotate = useTransform(smooth, [0, 1], [-SWEEP / 2, SWEEP / 2]);
  const reading = useTransform(scrollYProgress, (value) => `${Math.round(value * 100)}`);

  return (
    <div aria-hidden className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
        {Array.from({ length: TICKS }, (_, index) => {
          const major = index % 6 === 0;
          return (
            <line
              key={index}
              x1="50"
              y1="7"
              x2="50"
              y2={major ? 14 : 10.5}
              stroke={index > 18 ? "#F7B500" : "rgba(255,255,255,0.7)"}
              strokeWidth={major ? 1.4 : 0.7}
              transform={`rotate(${-SWEEP / 2 + (index * SWEEP) / (TICKS - 1)} 50 50)`}
            />
          );
        })}
      </svg>
      <motion.div style={{ rotate }} className="absolute inset-0">
        <span className="absolute left-1/2 top-[17%] h-[33%] w-[2px] -translate-x-1/2 rounded-full bg-[#F7B500]" />
      </motion.div>
      <span className="absolute left-1/2 top-1/2 h-[9%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F7B500]" />
      <motion.span className="absolute inset-x-0 bottom-[13%] text-center text-[0.8em] font-medium tabular-nums text-white">
        {reading}
      </motion.span>
    </div>
  );
}

/** Small corner dial that takes over once the hero has scrolled away. */
export function CornerGauge() {
  const { scrollY, scrollYProgress } = useScroll();
  const opacity = useTransform([scrollY, scrollYProgress], ([y, p]: number[]) => {
    const height = typeof window === "undefined" ? 900 : window.innerHeight;
    if (p > 0.95) return 0;
    return Math.min(1, Math.max(0, (y - height * 0.7) / 200));
  });
  const scale = useTransform(opacity, [0, 1], [1.8, 1]);

  return (
    <motion.div
      aria-hidden
      style={{ opacity, scale }}
      className="pointer-events-none fixed bottom-6 right-6 z-[70] hidden origin-bottom-right rounded-full bg-[#0B1118]/85 p-1.5 lg:block"
    >
      <PressureGauge className="w-[68px] text-[13px]" />
    </motion.div>
  );
}
