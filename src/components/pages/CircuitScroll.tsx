"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useReduced } from "@/components/ui/useMedia";

const steps = [
  { title: "System design", text: "Defining circuit architecture, pump and motor sizing, reservoir capacity, and cooling requirements to match the target pressure and flow rate." },
  { title: "Application engineering", text: "Reviewing duty cycle, control logic, safety considerations, and how the hydraulic system integrates with the machine's mechanical and electrical structure." },
  { title: "Component selection", text: "Identifying pumps, valves, cylinders, filtration, and fittings compatible with the fluid, operating temperature, and service intervals the application requires." },
  { title: "System modification", text: "Upgrading or re-engineering existing hydraulic systems to improve efficiency, extend component life, or accommodate new functionality." },
  { title: "Technical support", text: "Guidance during commissioning, troubleshooting in the field, and maintenance planning to keep systems running with minimal unplanned downtime." },
];

/** A simple circuit that fills with pressure while the five services pass. */
export default function CircuitScroll() {
  const ref = useRef<HTMLUListElement>(null);
  const reduced = useReduced();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const flow = useTransform(scrollYProgress, (value) => (reduced ? 1 : value));
  useMotionValueEvent(scrollYProgress, "change", (value) =>
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length)))),
  );
  const symbol = (index: number) =>
    `transition-[stroke] duration-500 ${reduced || active >= index ? "stroke-[#F7B500]" : "stroke-white/45"}`;

  return (
    <section className="relative bg-[#0B1118]">
      <div className="mx-auto grid w-full max-w-[1600px] px-6 sm:px-10 lg:grid-cols-2 lg:gap-24 xl:px-16">
        <div className="sticky top-0 z-10 -mx-6 flex h-[40svh] items-end justify-center bg-[#0B1118] px-6 pb-4 pt-20 sm:-mx-10 lg:mx-0 lg:h-[100svh] lg:items-center lg:px-0 lg:pb-0">
          <svg
            viewBox="20 20 460 520"
            role="img"
            aria-label="Hydraulic circuit: tank, pump, valve, cylinder, and return filter"
            fill="none"
            strokeWidth="2.5"
            strokeLinejoin="round"
            className="h-full max-h-[620px] w-full"
          >
            {/* pipework, then the pressure filling it */}
            <path d={PIPE} className="stroke-white/20" />
            <motion.path d={PIPE} style={{ pathLength: flow }} className="stroke-[#F7B500]" />
            <g fill="#0B1118">
              {/* pump */}
              <g className={symbol(0)}>
                <circle cx="110" cy="400" r="38" />
                <path d="M96 382h28l-14-20z" fill="currentColor" className="text-[#F7B500]" />
              </g>
              {/* cylinder */}
              <g className={symbol(1)}>
                <rect x="90" y="50" width="250" height="66" />
                <path d="M210 50v66M224 50v66M224 83h220M444 66v34" />
              </g>
              {/* directional valve */}
              <g className={symbol(2)}>
                <rect x="80" y="225" width="80" height="70" />
                <rect x="160" y="225" width="80" height="70" />
                <rect x="240" y="225" width="80" height="70" />
                <path d="M106 283v-46M99 248l7-11 7 11M134 237v46M127 272l7 11 7-11M182 237v10h36v-10M182 283v-10h36v10M262 283l36-46M262 237l36 46" />
              </g>
              {/* filter */}
              <g className={symbol(3)}>
                <path d="M290 362l38 38-38 38-38-38z" />
                <path d="M252 400h76" strokeDasharray="6 6" />
              </g>
              {/* gauge */}
              <g className={symbol(4)}>
                <circle cx="400" cy="330" r="34" />
                <path d="M400 330l16-18M378 344a26 26 0 1 1 44 0" />
              </g>
              {/* tank */}
              <path d="M60 480v36h380v-36" className="stroke-white/60" />
            </g>
          </svg>
        </div>

        <ul ref={ref} className="pb-[12svh] lg:py-[22svh]">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={`flex min-h-[44svh] flex-col justify-center transition-opacity duration-500 lg:min-h-[56svh] ${
                reduced || active === index ? "opacity-100" : "lg:opacity-45"
              }`}
            >
              <h2 className="text-[clamp(2rem,4.2vw,4.4rem)] font-light leading-none tracking-[-0.055em] text-[#F7B500]">{step.title}</h2>
              <p className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-white/85 lg:mt-7 lg:text-[18px]">{step.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PIPE =
  "M110 500V438M110 362V295M110 225V116M110 330H366M290 116V225M290 295V362M290 438V500";
