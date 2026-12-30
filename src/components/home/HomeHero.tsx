"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { BracketEdge } from "@/components/ui/Brackets";
import { useReduced } from "@/components/ui/useMedia";
import PressureGauge from "./PressureGauge";
import { callouts, heroImage, phoneCallouts, services } from "./home-data";

/**
 * The opening runs entirely in CSS (see "Home opening" in globals.css) so
 * it starts with the first paint. The `intro-skip` class on <html> jumps
 * straight to the finished hero; `Opening` adds it when the scene ends.
 */
export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#070B10] text-white"
    >
      <div className="home-photo absolute inset-0 overflow-hidden">
        <motion.div style={reduced ? undefined : { y: drift, scale: zoom }} className="absolute inset-0">
          {/* Always the photo's own 16:9 shape, so callouts stay on target */}
          <div className="absolute left-1/2 top-1/2 aspect-video min-h-full w-[max(100%,177.8svh)] -translate-x-[26%] -translate-y-1/2 lg:-translate-x-1/2">
            <Image src={heroImage} alt="" fill priority sizes="max(100vw, 178vh)" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,16,0.5)_0%,rgba(7,11,16,0.05)_32%,rgba(7,11,16,0.2)_52%,rgba(7,11,16,0.92)_92%)]" />
            <div className="home-late">
              <div className="hidden lg:block">
                {callouts.map((item) => (
                  <Callout key={item.label} {...item} />
                ))}
              </div>
              <div className="lg:hidden">
                {phoneCallouts.map((item) => (
                  <Callout key={item.label} {...item} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Intro copy */}
      <div className="home-late absolute left-5 right-5 top-24 z-10 max-w-[23rem] sm:left-6 lg:top-28 xl:left-10">
        <p className="text-[16px] leading-relaxed text-white [text-shadow:0_1px_18px_rgba(7,11,16,0.9)] lg:text-[17px]">
          We supply, manufacture, engineer, and service hydraulic components
          and systems for industrial clients.
        </p>
      </div>

      {/* Glass panel */}
      <div className="home-late absolute right-6 top-28 z-10 hidden w-[300px] lg:block xl:right-10">
        <div className="flex items-center gap-5 rounded-3xl border border-white/15 bg-[#0B1118]/82 p-5">
          <PressureGauge className="w-[116px] shrink-0 text-[19px]" />
          <ul className="grid gap-1">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="block py-1 text-[14px] text-white/85 transition-colors duration-200 hover:text-[#FFC72C]"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-6 sm:px-6 lg:pb-8 xl:px-10">
        <div className="home-late mb-4 flex justify-start lg:mb-3 lg:justify-end">
          <a
            href="#quick-enquiry"
            className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#F7B500] px-6 text-[15px] font-semibold text-[#15100A] transition-colors duration-300 hover:bg-[#FFC72C]"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
        <h1>
          <span className="sr-only">PrimePart Industries: complete hydraulic solutions</span>
          <span aria-hidden className="home-title flex justify-between text-[18.2vw] font-light uppercase leading-none tracking-[-0.055em]">
            <span className="home-word-left relative py-[0.1em] pl-[0.14em]">
              <span className="absolute inset-y-0 left-0 text-[0.45em]"><BracketEdge side="left" /></span>
              Prime
            </span>
            <span className="home-word-right relative py-[0.1em] pr-[0.18em]">
              Part
              <span className="absolute inset-y-0 right-0 text-[0.45em]"><BracketEdge side="right" /></span>
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
}

function Callout({ label, x, y, dx, dy }: (typeof callouts)[number]) {
  return (
    <div aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <polyline
          points={`${x},${y} ${x},${y + dy} ${x + dx},${y + dy}`}
          fill="none"
          stroke="white"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        style={{ left: `${x}%`, top: `${y}%` }}
        className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-white"
      >
        <span className="absolute inset-0 text-[22px]">
          <BracketEdge side="left" />
          <BracketEdge side="right" />
        </span>
        <span className="h-2 w-2 rounded-full bg-[#F7B500] ring-4 ring-[#F7B500]/30" />
      </span>
      <span
        style={{ left: `${x + dx}%`, top: `${y + dy}%` }}
        className={`absolute -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0B1118]/80 px-3 py-1 text-[13px] ${dx < 0 ? "-translate-x-full" : ""}`}
      >
        {label}
      </span>
    </div>
  );
}
