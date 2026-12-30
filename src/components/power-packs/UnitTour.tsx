"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { getLenis } from "@/components/primepart/SmoothScroll";
import Brackets from "@/components/ui/Brackets";
import { useReduced } from "@/components/ui/useMedia";
import { clamp, settle } from "@/lib/motion";

const photo = "/images/primepart/power-packs/unit-cut.webp";
const ASPECT = 2680 / 2184;

/** x/y: where the part sits in the photo. zoom: relative to a full-screen fit. */
const parts = [
  { name: "Reservoir", x: 0.33, y: 0.7, zoom: 1.35, text: "Sized for oil volume, heat dissipation, and air release." },
  { name: "Motor", x: 0.33, y: 0.42, zoom: 1.7, text: "Motor power is checked against pressure rating and flow requirement, so the unit runs within its design envelope." },
  { name: "Pump", x: 0.54, y: 0.41, zoom: 2, text: "Operating pressure and flow are matched to the actuators and cycle times." },
  { name: "Valves", x: 0.635, y: 0.34, zoom: 2, text: "Hoses, fittings, and manifold connections are routed to minimise pressure drop and simplify inspection." },
  { name: "Filtration", x: 0.62, y: 0.5, zoom: 2.1, text: "Filtration, cooling, and monitoring points are placed so the system stays clean and within temperature limits." },
  { name: "Controls", x: 0.92, y: 0.36, zoom: 1.8, text: "Controls are specified with the rest of the unit, for continuous, intermittent, or peak-load operation." },
];

/** Opening, full screen, six parts, full screen again. */
const LAST = parts.length + 2;
const FIRST_PART = 2;

type View = { width: number; x: number; y: number };

function viewAt(step: number, W: number, H: number): View {
  const cover = Math.max(W, H * ASPECT);
  const phone = W < 768;
  // An upright screen is too narrow for the whole unit at full height.
  if (step === 0 || (W < H && step === LAST)) {
    const width = Math.min(W * (phone ? 1.06 : 0.96), H * 0.72 * ASPECT);
    const height = width / ASPECT;
    return { width, x: (W - width) / 2, y: W < H ? H * 0.64 - height / 2 : H - height };
  }
  const part = parts[step - FIRST_PART];
  const width = cover * (part ? (phone ? 1 + (part.zoom - 1) * 0.35 : part.zoom) : 1);
  const height = width / ASPECT;
  const [fx, fy] = part ? [part.x, part.y] : [0.52, 0.5];
  const [tx, ty] = part ? (phone ? [0.5, 0.36] : [0.68, 0.48]) : [0.5, 0.5];
  return {
    width,
    x: clamp(tx * W - fx * width, W - width, 0),
    y: clamp(ty * H - fy * height, (phone ? H * 0.62 : H) - height, 0),
  };
}

export default function UnitTour() {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const [active, setActive] = useState(-1);
  const [ready, setReady] = useState(false);
  const size = useMotionValue({ W: 1440, H: 900 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const step = useTransform(scrollYProgress, (value) => settle(value * LAST, LAST));

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      size.set({ W: entry.contentRect.width, H: entry.contentRect.height });
      setReady(true);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [size, reduced]);

  const view = useTransform(() => {
    const s = step.get();
    const { W, H } = size.get();
    const from = Math.floor(s);
    const t = s - from;
    const a = viewAt(from, W, H);
    const b = viewAt(Math.min(LAST, from + 1), W, H);
    const mix = (key: keyof View) => a[key] + (b[key] - a[key]) * t;
    return { width: mix("width"), x: mix("x"), y: mix("y"), W, H, s };
  });
  const transform = useTransform(view, (v) => `translate3d(${v.x}px, ${v.y}px, 0) scale(${v.width / 1000})`);
  const titleY = useTransform(step, [0, 0.6], ["0%", "-190%"]);
  const scrim = useTransform(step, [1.3, 2, LAST - 1, LAST - 0.3], [0, 1, 1, 0]);

  // Leader line: grows from the text to the part once the camera has stopped.
  const line = useTransform(view, (v) => {
    const index = Math.round(v.s) - FIRST_PART;
    const part = parts[index];
    if (!part) return { x1: 0, y1: 0, x2: 0, y2: 0, shown: 0 };
    const px = v.x + part.x * v.width;
    const py = v.y + (part.y * v.width) / ASPECT;
    const grow = clamp(1 - Math.abs(v.s - Math.round(v.s)) * 9);
    const phone = v.W < 768;
    const [sx, sy] = phone ? [px, v.H * 0.62] : [v.W * 0.05, py];
    return { x1: sx, y1: sy, x2: sx + (px - sx) * grow, y2: sy + (py - sy) * grow, shown: grow };
  });
  const x1 = useTransform(line, (l) => l.x1);
  const y1 = useTransform(line, (l) => l.y1);
  const x2 = useTransform(line, (l) => l.x2);
  const y2 = useTransform(line, (l) => l.y2);
  const dot = useTransform(line, (l) => (l.shown > 0.98 ? 1 : 0));
  const lineOpacity = useTransform(line, (l) => clamp(l.shown * 4));
  const textTop = useTransform(view, ({ s, W, H }) => {
    if (W < 768) return H * 0.62;
    const index = clamp(Math.round(s) - FIRST_PART, 0, parts.length - 1);
    const rest = viewAt(index + FIRST_PART, W, H);
    return rest.y + (parts[index].y * rest.width) / ASPECT;
  });

  useMotionValueEvent(step, "change", (value) => {
    const near = Math.round(value);
    setActive(Math.abs(value - near) < 0.3 ? near - FIRST_PART : -1);
  });

  const goTo = (index: number) => {
    const node = ref.current;
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY;
    const target = top + ((index + FIRST_PART) / LAST) * (node.offsetHeight - window.innerHeight);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target });
  };

  const title = (
    <h1 className="text-center text-[14.2vw] portrait:text-[21vw] font-light uppercase leading-[0.9] tracking-[-0.06em]">
      <Brackets>
        Power <br className="landscape:hidden" />packs
      </Brackets>
    </h1>
  );

  if (reduced) {
    return (
      <section className="bg-[#070B10] px-6 pb-20 pt-32 text-white sm:px-10">
        {title}
        <Image src={photo} alt={alt} width={2680} height={2184} sizes="100vw" className="mx-auto mt-10 h-auto w-full max-w-[1100px]" />
        <dl className="mx-auto mt-12 grid max-w-[1100px] gap-10 sm:grid-cols-2">
          {parts.map((part) => (
            <div key={part.name}>
              <dt className="text-3xl font-light tracking-[-0.04em] text-[#F7B500]">{part.name}</dt>
              <dd className="mt-2 text-[17px] leading-relaxed text-white/85">{part.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[760svh] bg-[#070B10] text-white">
      <div ref={frame} className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden">
        <motion.div style={{ y: titleY }} className="absolute inset-x-0 top-[13svh] px-4">
          {title}
        </motion.div>

        <motion.div
          style={{ transform }}
          className={`absolute left-0 top-0 w-[1000px] origin-top-left transition-opacity duration-1000 will-change-transform ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <Image src={photo} alt={alt} width={2680} height={2184} preload sizes="(max-width: 767px) 300vw, 200vw" className="h-auto w-full max-w-none" />
        </motion.div>

        <motion.div aria-hidden style={{ opacity: scrim }} className="absolute inset-0">
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(7,11,16,0.94)_0%,rgba(7,11,16,0.8)_30%,rgba(7,11,16,0)_62%)] md:block" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#070B10_0%,rgba(7,11,16,0.93)_36%,rgba(7,11,16,0)_60%)] md:hidden" />
        </motion.div>

        <motion.svg aria-hidden style={{ opacity: lineOpacity }} className="pointer-events-none absolute inset-0 h-full w-full">
          <motion.line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F7B500" strokeWidth="1.5" />
          <motion.circle cx={x2} cy={y2} r="5" fill="#F7B500" style={{ opacity: dot }} />
        </motion.svg>

        {/* Name above the line, explanation below it */}
        <motion.div style={{ y: textTop }} className="absolute left-0 top-0 w-full px-6 md:w-[46vw] md:pl-[5vw] md:pr-0">
          {parts.map((part, index) => {
            const on = active === index;
            return (
              <div key={part.name} aria-hidden={!on} className="absolute inset-x-0 top-0 px-6 md:pl-[5vw] md:pr-0">
                <div className="overflow-hidden max-md:pt-4 md:absolute md:bottom-full md:pb-3">
                  <h2
                    className={`text-[clamp(2.6rem,6.6vw,7.6rem)] font-light leading-[1.02] tracking-[-0.06em] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      on ? "translate-y-0" : active > index ? "-translate-y-[130%]" : "translate-y-[130%]"
                    }`}
                  >
                    {part.name}
                  </h2>
                </div>
                <p
                  className={`mt-3 max-w-[25rem] text-[16px] leading-relaxed text-white/85 transition-opacity md:mt-6 md:text-[18px] ${
                    on ? "opacity-100 delay-300 duration-700" : "opacity-0 duration-200"
                  }`}
                >
                  {part.text}
                </p>
              </div>
            );
          })}
        </motion.div>

        <motion.ul style={{ opacity: scrim }} className="absolute bottom-8 left-[5vw] hidden gap-7 md:flex">
          {parts.map((part, index) => (
            <li key={part.name}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={active === index ? "step" : undefined}
                className={`min-h-11 text-[15px] transition-colors duration-300 ${active === index ? "text-[#F7B500]" : "text-white/70 hover:text-white"}`}
              >
                {part.name}
              </button>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

const alt =
  "PrimePart hydraulic power pack: blue reservoir with motor, pump, valve block, pressure gauge, and control box";
