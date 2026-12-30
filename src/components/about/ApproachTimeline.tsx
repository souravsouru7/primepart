"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Reveal from "@/components/primepart/Reveal";
import { steps } from "./about-data";

export default function ApproachTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="approach" className="relative bg-[#0B1118] py-16 text-white sm:py-20 lg:py-32">
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-6 xl:px-10">
        <Reveal>
          <h2 className="font-[family-name:var(--font-wide)] text-[clamp(1.9rem,4.6vw,4.4rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">
            Our{" "}
            <span className="font-[family-name:var(--font-serif)] font-medium italic tracking-[-0.01em] text-[#F7B500]">
              approach
            </span>
          </h2>
        </Reveal>

        <ol ref={ref} className="relative mt-12 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-12 xl:gap-16">
          {/* Pressure line: runs down the side on phones, across on desktop */}
          <li aria-hidden className="absolute bottom-0 left-[9px] top-0 w-[3px] rounded-full bg-white/12 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[9px] lg:h-[3px] lg:w-auto">
            <motion.span
              style={reduced ? undefined : { scaleY: fill }}
              className="absolute inset-0 origin-top rounded-full bg-[#F7B500] lg:hidden"
            />
            <motion.span
              style={reduced ? undefined : { scaleX: fill }}
              className="absolute inset-0 hidden origin-left rounded-full bg-[#F7B500] lg:block"
            />
          </li>

          {steps.map((step, index) => (
            <li key={step.title} className="relative pl-12 lg:pl-0 lg:pt-14">
              <span
                aria-hidden
                className="absolute left-0 top-1 h-[21px] w-[21px] rounded-full border-[5px] border-[#F7B500] bg-[#0B1118] lg:top-0"
              />
              <Reveal delay={index * 0.12}>
                <h3 className="font-[family-name:var(--font-wide)] text-[clamp(1.35rem,2.1vw,2rem)] font-bold tracking-[-0.03em] text-[#F7B500]">
                  {step.title}
                </h3>
                <p className="mt-4 text-[16px] leading-relaxed text-white/85">{step.lead}</p>
                {step.body ? (
                  <p className="mt-4 text-[15px] leading-relaxed text-white/65">{step.body}</p>
                ) : null}
                {step.points ? (
                  <ul className="mt-5 grid gap-3">
                    {step.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
                        <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F7B500]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
