"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Reveal from "@/components/primepart/Reveal";
import { story, storyImages } from "./about-data";

export default function AboutStory() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const up = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const down = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      ref={ref}
      id="story"
      className="relative overflow-hidden bg-[#FFFAF8] py-16 text-[#0B0F19] sm:py-20 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-6 xl:px-10">
        <Reveal>
          <h2 className="max-w-[18ch] font-[family-name:var(--font-wide)] text-[clamp(1.7rem,4.6vw,4.4rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
            A dependable extension of{" "}
            <span className="font-[family-name:var(--font-serif)] font-medium italic tracking-[-0.01em] text-[#0A2FE9]">
              your engineering team
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20">
          <div className="grid gap-6">
            {story.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p
                  className={
                    index === 0
                      ? "text-[17px] leading-relaxed text-[#1F2430] sm:text-[19px]"
                      : "text-[15.5px] leading-relaxed text-[#5B6270] sm:text-base"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Collage: portholes echo the openings in the fly-through */}
          <div className="relative mx-auto aspect-square w-full max-w-[620px]">
            <div className="absolute inset-[9%] overflow-hidden rounded-full">
              <Image
                src={storyImages.main.src}
                alt={storyImages.main.alt}
                fill
                sizes="(max-width: 1023px) 82vw, 560px"
                className="object-cover"
              />
            </div>
            <div aria-hidden className="absolute inset-[5%] rounded-full border border-dashed border-[#F7B500]" />
            <motion.div
              style={reduced ? undefined : { y: up }}
              className="absolute right-0 top-0 h-[36%] w-[36%] overflow-hidden rounded-full border-[6px] border-[#FFFAF8] sm:border-[10px]"
            >
              <Image src={storyImages.top.src} alt={storyImages.top.alt} fill sizes="230px" className="object-cover" />
            </motion.div>
            <motion.div
              style={reduced ? undefined : { y: down }}
              className="absolute bottom-0 left-0 h-[42%] w-[42%] overflow-hidden rounded-full border-[6px] border-[#FFFAF8] sm:border-[10px]"
            >
              <Image src={storyImages.bottom.src} alt={storyImages.bottom.alt} fill sizes="270px" className="object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
