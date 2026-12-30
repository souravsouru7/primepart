"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Plus } from "lucide-react";
import Reveal from "@/components/primepart/Reveal";
import { whatsappLink } from "@/lib/site";
import { catalogue } from "./catalogue-data";

/** Pick parts across the ranges, then send them as one WhatsApp enquiry. */
export default function ComponentCatalogue() {
  const [picked, setPicked] = useState<string[]>([]);
  const [current, setCurrent] = useState(catalogue[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const range of catalogue) {
      const node = document.getElementById(range.id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  const toggle = (type: string) =>
    setPicked((list) => (list.includes(type) ? list.filter((item) => item !== type) : [...list, type]));

  const message = ["Hello PrimePart, I need a quotation for:", "", ...picked.map((type) => `- ${type}`)].join("\n");

  return (
    <div className="bg-[#FFFCFD] text-[#0B0F19]">
      <div className="mx-auto grid w-full max-w-[1600px] px-6 sm:px-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 xl:px-16">
        <nav aria-label="Component ranges" className="hidden lg:block">
          <ul className="sticky top-32 grid gap-1 py-28">
            {catalogue.map((range) => (
              <li key={range.id}>
                <a
                  href={`#${range.id}`}
                  aria-current={current === range.id ? "location" : undefined}
                  className={`block border-l-2 py-2.5 pl-5 text-[16px] transition-colors duration-300 ${
                    current === range.id
                      ? "border-[#0A2FE9] text-[#0A2FE9]"
                      : "border-[#0B0F19]/15 text-[#4B5262] hover:text-[#0A2FE9]"
                  }`}
                >
                  {range.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="max-w-[44rem] pt-16 text-[clamp(1.35rem,2.1vw,2rem)] font-light leading-[1.35] tracking-[-0.025em] lg:pt-28">
            Tap the parts you need as you go. We put them into one WhatsApp
            message, ready to send.
          </p>
          {catalogue.map((range) => (
            <section
              key={range.id}
              id={range.id}
              className="grid scroll-mt-0! gap-8 border-b border-[#0B0F19]/12 py-16 last:border-0 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:items-center md:gap-12 lg:py-24 xl:gap-20"
            >
              <Reveal>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#0B1118] md:aspect-[4/5]">
                  <Image
                    src={range.image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 100vw, 480px"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
              </Reveal>
              <div>
                <h2 className="text-[clamp(2.1rem,4.4vw,4.4rem)] font-light leading-none tracking-[-0.055em]">{range.title}</h2>
                <ul className="mt-7 flex flex-wrap gap-2.5" aria-label={`${range.title}: choose what you need`}>
                  {range.types.map((type) => {
                    const on = picked.includes(type);
                    return (
                      <li key={type}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(type)}
                          className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[15px] transition-colors duration-200 ${
                            on
                              ? "border-[#0A2FE9] bg-[#0A2FE9] text-white"
                              : "border-[#0B0F19]/25 hover:border-[#0A2FE9] hover:text-[#0A2FE9]"
                          }`}
                        >
                          {on ? <Check aria-hidden className="h-4 w-4" /> : <Plus aria-hidden className="h-4 w-4" />}
                          {type}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <ul className="mt-8 grid gap-3.5 text-[16px] leading-relaxed text-[#4B5262]">
                  {range.points.map((point) => (
                    <li key={point} className="flex gap-3.5">
                      <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#0A2FE9]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>

      <p role="status" className="sr-only">
        {picked.length ? `${picked.length} selected` : ""}
      </p>
      <AnimatePresence>
        {picked.length ? (
          <motion.div
            initial={{ y: 110 }}
            animate={{ y: 0 }}
            exit={{ y: 110 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-3 z-[70] mx-auto flex max-w-[620px] items-center gap-3 rounded-full border border-white/15 bg-[#0B1118] p-2 pl-5 text-white shadow-2xl sm:bottom-6"
          >
            <span className="whitespace-nowrap text-[15px]">{picked.length} selected</span>
            <button type="button" onClick={() => setPicked([])} className="h-11 px-2 text-[14px] text-white/70 underline underline-offset-4 hover:text-white">
              Clear
            </button>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#F7B500] px-5 text-[15px] font-semibold text-[#15100A] transition-colors duration-300 hover:bg-[#FFC72C]"
            >
              <span>Send<span className="max-sm:sr-only"> on WhatsApp</span></span>
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
