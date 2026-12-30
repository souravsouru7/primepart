"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReduced } from "@/components/ui/useMedia";
import { clamp, settle } from "@/lib/motion";

const dir = "/images/primepart/power-packs";
const steps = [
  {
    title: "Design & select",
    text: "Pump and motor selection, reservoir fabrication, and manifold design, checked against pressure rating, flow requirement, and motor power.",
    image: `${dir}/design.webp`,
    alt: "Machined steel flanges on technical drawings",
  },
  {
    title: "Integrate & assemble",
    text: "Valve and control integration, hydraulic piping, and assembly support.",
    image: `${dir}/assemble.webp`,
    alt: "Metal pipework and flexible hoses on a machine",
  },
  {
    title: "Built for the application",
    text: "Component selection and layouts that consider space, maintenance, and performance.",
    image: `${dir}/application.webp`,
    alt: "Large industrial plant with overhead crane",
  },
];
const LAST = steps.length - 1;

/** Full-screen photos pulled over one another like a shutter. */
export default function ProcessWipe() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const step = useTransform(scrollYProgress, (value) => settle(value * LAST, LAST, 0.35));
  useMotionValueEvent(step, "change", (value) => setActive(Math.round(value)));

  return (
    <section ref={ref} className={`relative bg-[#070B10] text-white ${reduced ? "" : "h-[380svh]"}`}>
      <div className={reduced ? "" : "sticky top-0 h-[100svh] min-h-[560px] overflow-hidden"}>
        {steps.map((item, index) => (
          <Panel key={item.title} item={item} index={index} step={step} on={reduced || active === index} past={active > index} reduced={reduced} />
        ))}
      </div>
    </section>
  );
}

function Panel({ item, index, step, on, past, reduced }: {
  item: (typeof steps)[number]; index: number; step: MotionValue<number>; on: boolean; past: boolean; reduced: boolean;
}) {
  const clipPath = useTransform(step, (value) => `inset(${index ? (1 - clamp(value - index + 1)) * 100 : 0}% 0 0 0)`);
  // The photo travels against the shutter edge, then keeps drifting up as the next one covers it.
  const y = useTransform(step, (value) => `${clamp(index - value, -1, 1) * 16}%`);

  return (
    <motion.article
      aria-hidden={!on}
      style={reduced ? undefined : { clipPath }}
      className={reduced ? "relative h-[90svh]" : "absolute inset-0"}
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div style={reduced ? undefined : { y }} className="absolute -inset-y-[16%] inset-x-0">
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 767px) 200vw, 100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,11,16,0.93)_0%,rgba(7,11,16,0.35)_50%,rgba(7,11,16,0.25)_100%)]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 grid gap-5 px-6 pb-12 sm:px-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-16 xl:px-[5vw]">
        <h2 className="overflow-hidden pb-[0.1em] text-[clamp(2.6rem,7.6vw,8.8rem)] font-light leading-[0.96] tracking-[-0.06em] lg:col-span-8">
          <span className={`block transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "translate-y-0" : past ? "-translate-y-[115%]" : "translate-y-[115%]"}`}>
            {item.title}
          </span>
        </h2>
        <p className={`max-w-[28rem] text-[16.5px] leading-relaxed text-white/85 transition-opacity duration-700 lg:col-span-4 lg:pb-3 lg:text-[18px] ${on ? "opacity-100 delay-300" : "opacity-0"}`}>
          {item.text}
        </p>
      </div>
    </motion.article>
  );
}
