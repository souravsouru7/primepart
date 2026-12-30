"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import Brackets from "@/components/ui/Brackets";
import { useMedia, useReduced } from "@/components/ui/useMedia";
import { getLenis } from "@/components/primepart/SmoothScroll";
import { moved } from "@/lib/hover";
import { industries } from "./home-data";

/** Desktop card row is 136vw wide, so it travels 36vw past the screen. */
const TRAVEL_VW = 36;

export default function IndustryRail() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const desktop = useMedia("(min-width: 1024px)");
  const pinned = desktop && !reduced;
  const [open, setOpen] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.08, 0.92], ["0vw", `-${TRAVEL_VW}vw`]);

  // Tabbing to a card that is still off screen brings it into view.
  const bringIn = (index: number) => {
    const section = ref.current;
    if (!pinned || !section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;
    const target = top + distance * (0.08 + (0.84 * index) / (industries.length - 1));
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target);
    else window.scrollTo({ top: target });
  };

  return (
    <section
      ref={ref}
      id="industries"
      className="relative scroll-mt-0! bg-[#070B10] text-white motion-safe:lg:h-[calc(100svh+75vw)]"
    >
      <div className="flex flex-col justify-center gap-10 overflow-clip py-20 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-[100svh] motion-safe:lg:min-h-[620px] lg:gap-8 lg:pb-8 lg:pt-20">
        <motion.ul
          style={{ x: pinned ? x : 0 }}
          className={`flex gap-4 px-6 sm:px-10 lg:gap-[2vw] lg:px-[4vw] ${
            pinned
              ? "w-[136vw]"
              : "snap-x snap-mandatory scroll-px-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }`}
        >
          {industries.map((industry, index) => {
            const isOpen = open === index;
            return (
              <li
                key={industry.title}
                onMouseMove={(event) => desktop && moved(event) && setOpen(index)}
                onMouseLeave={() => desktop && setOpen(null)}
                className="relative h-[min(64svh,520px)] w-[74vw] shrink-0 snap-start overflow-hidden rounded-[26px] bg-[#131C28] sm:w-[42vw] lg:h-[62svh] lg:w-[24vw]"
              >
                <div
                  aria-hidden={!isOpen}
                  className={`absolute inset-x-0 bottom-0 h-[48%] p-6 pt-7 transition-opacity duration-300 xl:p-8 ${isOpen ? "opacity-100 delay-100" : "opacity-0"}`}
                >
                  <p className="text-[15.5px] leading-relaxed text-white/85 xl:text-[17px]">{industry.text}</p>
                </div>
                <div
                  className={`absolute inset-x-0 top-0 h-full overflow-hidden rounded-[26px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "-translate-y-[48%]" : ""}`}
                >
                  {/* Moves against the panel, so the photo stays centred */}
                  <div className={`absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "translate-y-[24%]" : ""}`}>
                    <Image
                      src={industry.image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 74vw, (max-width: 1023px) 42vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070B10]/95 to-transparent" />
                  <h3 className="absolute bottom-5 left-6 right-14 text-[clamp(1.35rem,1.9vw,2.1rem)] font-light leading-tight tracking-[-0.04em] xl:left-8">
                    {industry.title}
                  </h3>
                  <span
                    aria-hidden
                    className={`absolute bottom-6 right-6 text-3xl font-light leading-none text-[#F7B500] transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </div>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`${industry.title}: ${industry.text}`}
                  onFocus={(event) => {
                    if (!event.currentTarget.matches(":focus-visible")) return;
                    setOpen(index);
                    bringIn(index);
                  }}
                  onClick={() => setOpen(isOpen && !desktop ? null : index)}
                  className="absolute inset-0 rounded-[26px] outline-offset-[-4px]!"
                />
              </li>
            );
          })}
        </motion.ul>
        <h2 className="order-first px-6 text-[clamp(2.4rem,6vw,6rem)] font-light uppercase leading-none tracking-[-0.055em] sm:px-10 lg:order-none lg:px-0 lg:text-center">
          <Brackets>Industries</Brackets>
        </h2>
      </div>
    </section>
  );
}
