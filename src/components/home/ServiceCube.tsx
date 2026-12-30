"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Brackets, { BracketEdge } from "@/components/ui/Brackets";
import { useReduced } from "@/components/ui/useMedia";
import { services } from "./home-data";

const LAST = services.length - 1;
/** Extra travel before the first turn and after the last one. */
const PAD = 0.25;
const TRAVEL = LAST + PAD * 2;

/** Rests on each whole number, turning quickly in between. */
function settle(value: number) {
  const clamped = Math.min(LAST, Math.max(0, value));
  const base = Math.floor(clamped);
  const t = Math.min(1, Math.max(0, (clamped - base - 0.24) / 0.52));
  return base + t * t * (3 - 2 * t);
}

export default function ServiceCube() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const turn = useTransform(scrollYProgress, (value) => settle(value * TRAVEL - PAD));
  const up = useTransform(turn, (value) => value * 90);
  const down = useTransform(turn, (value) => value * -90);
  useMotionValueEvent(turn, "change", (value) => setActive(Math.round(value)));

  if (reduced) {
    return (
      <section id="services" className="bg-[#070B10] px-5 py-20 text-white sm:px-10">
        <h2 className="text-5xl font-light uppercase tracking-[-0.045em]"><Brackets>Services</Brackets></h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.id} id={service.id} className="overflow-hidden rounded-2xl bg-[#121B26]">
              <div className="relative h-64"><Image src={service.image} alt={service.alt} fill sizes="50vw" className="object-cover" /></div>
              <div className="p-6"><Copy service={service} /></div>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="services"
      className="relative h-[420svh] scroll-mt-0! bg-[#070B10] text-white [--h:min(33svh,300px)] md:[--h:min(56svh,38vw,640px)]"
    >
      {/* Link targets at the resting point of every service */}
      {services.map((service, index) => (
        <span
          key={service.id}
          id={service.id}
          aria-hidden
          className="absolute left-0"
          style={{ top: `calc(${(index + PAD) / TRAVEL} * (100% - 100svh))` }}
        />
      ))}

      <div className="sticky top-0 flex h-[100svh] min-h-[600px] flex-col items-center justify-center overflow-hidden pt-14">
        <h2 className="sr-only">Our services</h2>

        <div className="relative w-full px-6 sm:px-10 md:px-[9vw]">
          <span aria-hidden className="absolute -inset-y-6 left-6 hidden text-[7vw] text-white/60 md:block xl:left-14">
            <BracketEdge side="left" />
          </span>
          <span aria-hidden className="absolute -inset-y-6 right-6 hidden text-[7vw] text-white/60 md:block xl:right-14">
            <BracketEdge side="right" />
          </span>

          <div className="mx-auto grid max-w-[1480px] [perspective:1500px] md:grid-cols-2">
            <Cube rotateX={down} direction={1} active={active}>
              {(service) => (
                <div className="flex h-full flex-col justify-center bg-[#131C28] p-5 sm:p-8 lg:p-12">
                  <Copy service={service} />
                </div>
              )}
            </Cube>
            <Cube rotateX={up} direction={-1} active={active}>
              {(service) => (
                <div className="relative h-full bg-[#131C28]">
                  <Image src={service.image} alt={service.alt} fill sizes="(max-width: 767px) 100vw, 740px" className="object-cover" />
                  <ul className="absolute bottom-3 right-3 grid gap-1.5 rounded-2xl border border-white/15 bg-[#0B1118]/90 p-3.5 text-[13px] sm:bottom-5 sm:right-5 sm:p-5 sm:text-[14.5px]">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#F7B500]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Cube>
          </div>
        </div>

        <ul className="mt-8 grid w-full max-w-[1480px] grid-cols-2 px-6 sm:px-10 md:mt-14 md:grid-cols-4">
          {services.map((service, index) => (
            <li key={service.id} className="text-center">
              <a
                href={`#${service.id}`}
                aria-current={active === index ? "true" : undefined}
                className={`inline-flex min-h-11 items-center px-3 text-[14px] uppercase tracking-[-0.01em] transition-colors duration-300 lg:text-[17px] ${
                  active === index ? "text-[#F7B500]" : "text-white/70 hover:text-white"
                }`}
              >
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Service = (typeof services)[number];

function Copy({ service }: { service: Service }) {
  return (
    <>
      <h3 className="text-[clamp(1.6rem,3.5vw,3.5rem)] font-light uppercase leading-none tracking-[-0.05em] text-[#F7B500]">
        <span className="relative -ml-[0.05em] inline-block px-[0.25em] py-[0.18em]">
          <BracketEdge side="left" />
          {service.title}
          <BracketEdge side="right" />
        </span>
      </h3>
      <p className="mt-4 max-w-[34rem] text-[14.5px] leading-relaxed text-white/80 sm:text-[16px] lg:mt-7 lg:text-[17px]">
        {service.text}
      </p>
      <Link
        href={service.href}
        aria-label={`More about ${service.title.toLowerCase()}`}
        className="group mt-2 inline-flex min-h-11 items-center gap-2 self-start text-[15px] text-white underline decoration-[#F7B500] underline-offset-[6px] transition-colors duration-300 hover:text-[#F7B500] lg:mt-6 lg:text-[16px]"
      >
        Learn more
        <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </>
  );
}

/** Four-sided box; the two halves turn in opposite directions. */
function Cube({
  rotateX,
  direction,
  active,
  children,
}: {
  rotateX: ReturnType<typeof useTransform<number, number>>;
  direction: 1 | -1;
  active: number;
  children: (service: Service) => React.ReactNode;
}) {
  return (
    <div className="h-[var(--h)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--h)/-2))]">
      <motion.div style={{ rotateX }} className="relative h-full [transform-style:preserve-3d]">
        {services.map((service, index) => (
          <div
            key={service.id}
            inert={active !== index}
            style={{ transform: `rotateX(${direction * index * 90}deg) translateZ(calc(var(--h) / 2))` }}
            className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
          >
            {children(service)}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
