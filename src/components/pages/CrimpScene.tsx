"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import Brackets from "@/components/ui/Brackets";
import { useReduced } from "@/components/ui/useMedia";

const checks = [
  "Pressure rating verified against system requirements",
  "Fluid compatibility for mineral oil, synthetic, and water-based media",
  "Connection type matched: flange, threaded, or quick-disconnect",
  "Length and routing to reduce flex fatigue and abrasion",
];

/** Scrolling pushes the hose home and closes the crimping dies on it. */
export default function CrimpScene() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const [done, setDone] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, (value) => (reduced ? 1 : value));
  const hose = useTransform(p, [0, 0.3], [-190, 0]);
  const dieTop = useTransform(p, [0.3, 0.55, 0.68, 0.85], [-70, 0, 0, -70]);
  const dieBottom = useTransform(dieTop, (value) => -value);
  const squeeze = useTransform(p, [0.42, 0.55], [1.22, 1]);
  useMotionValueEvent(scrollYProgress, "change", (value) =>
    setDone(Math.min(checks.length, Math.max(0, Math.floor((value - 0.1) / 0.2)))),
  );

  return (
    <section ref={ref} className={`relative bg-[#0B1118] ${reduced ? "" : "h-[300svh]"}`}>
      <div className={`flex flex-col justify-center gap-6 overflow-hidden px-6 pb-8 pt-20 sm:px-10 lg:gap-8 xl:px-16 ${reduced ? "" : "sticky top-0 h-[100svh] min-h-[600px]"}`}>
        <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-[clamp(1.9rem,4.8vw,5rem)] font-light uppercase leading-none tracking-[-0.055em]">
            <Brackets>Hose & crimping</Brackets>
          </h2>
          <p className="max-w-[32rem] text-[15.5px] leading-relaxed text-white/80 lg:text-[17px]">
            Every finished assembly is checked for correct crimp diameter and
            length before it leaves the workshop.
          </p>
        </div>

        <svg viewBox="0 0 1200 380" role="img" aria-label="A hose being crimped onto a fitting" className="mx-auto min-h-0 w-full max-w-[1480px] flex-1 max-sm:max-h-[30svh] lg:max-h-[46svh]">
          <defs>
            <linearGradient id="crimp-steel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5B6B80" /><stop offset="0.35" stopColor="#D8DEE6" /><stop offset="1" stopColor="#2A3646" />
            </linearGradient>
            <linearGradient id="crimp-hose" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1B2634" /><stop offset="0.35" stopColor="#3B4A5E" /><stop offset="1" stopColor="#0A1018" />
            </linearGradient>
            <linearGradient id="crimp-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#B98300" /><stop offset="0.35" stopColor="#FFD36A" /><stop offset="1" stopColor="#8A5A00" />
            </linearGradient>
          </defs>
          {/* fitting */}
          <rect x="560" y="172" width="210" height="36" fill="url(#crimp-steel)" />
          <rect x="762" y="128" width="96" height="124" rx="6" fill="url(#crimp-steel)" />
          <path d="M762 168h96M762 212h96" stroke="#2A3646" strokeWidth="2" />
          <rect x="858" y="150" width="120" height="80" rx="4" fill="url(#crimp-steel)" />
          <path d="M872 150v80M886 150v80M900 150v80M914 150v80M928 150v80M942 150v80M956 150v80" stroke="#2A3646" strokeWidth="3" />
          {/* hose */}
          <motion.g style={{ x: hose }}>
            <rect x="-300" y="142" width="1010" height="96" fill="url(#crimp-hose)" />
            <path d="M-300 160H710" stroke="#F7B500" strokeWidth="3" />
          </motion.g>
          {/* ferrule */}
          <motion.g style={{ scaleY: squeeze, transformOrigin: "640px 190px", transformBox: "view-box" }}>
            <rect x="530" y="130" width="220" height="120" rx="8" fill="url(#crimp-gold)" />
            <path d="M566 130v120M602 130v120M638 130v120M674 130v120M710 130v120" stroke="#8A5A00" strokeWidth="4" />
          </motion.g>
          {/* dies */}
          <motion.path style={{ y: dieTop }} d="M500 0h280v96l-22 34H522l-22-34z" fill="#1B2634" stroke="#5B6B80" strokeWidth="2" />
          <motion.path style={{ y: dieBottom }} d="M500 380h280v-96l-22-34H522l-22 34z" fill="#1B2634" stroke="#5B6B80" strokeWidth="2" />
        </svg>

        <ul className="mx-auto grid w-full max-w-[1480px] gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {checks.map((check, index) => {
            const on = reduced || done > index;
            return (
              <li key={check} className={`border-t-2 pt-2.5 text-[14.5px] leading-snug transition-colors duration-500 lg:pt-4 lg:text-[16px] ${on ? "border-[#F7B500] text-white" : "border-white/20 text-white/65"}`}>
                {check}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
