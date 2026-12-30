"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { getLenis } from "@/components/primepart/SmoothScroll";
import { scenes, type Scene } from "./about-data";

/**
 * The camera position runs 0 → LAST along the scroll. Scene `i` rests
 * around position `i`; between rests the camera flies through the opening
 * of one scene into the next.
 */
const LAST = scenes.length - 1;
/** Extra travel at the end so the final scene holds before releasing. */
const TAIL = 0.45;
const TRAVEL = LAST + TAIL;
/** Share of each step spent resting before the camera moves. */
const REST = 0.22;

const STAGE = "relative h-[100svh] min-h-[540px] w-full overflow-hidden";

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export default function FlythroughHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const [current, setCurrent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const camera = useTransform(scrollYProgress, (value) => value * TRAVEL);

  useMotionValueEvent(camera, "change", (value) => {
    setCurrent(Math.max(0, Math.min(LAST, Math.round(value))));
  });

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const start = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;
    // Arrive a touch into the resting zone, clear of the transition.
    const position = index === 0 ? 0 : index + 0.06;
    const top = start + (position / TRAVEL) * distance;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(top, { duration: 1.3 });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  if (reduced) {
    return (
      <section aria-label="About PrimePart" className="bg-[#060A0F] text-white">
        {scenes.map((scene, index) => (
          <div key={scene.kicker} className={STAGE}>
            <SceneArt scene={scene} priority={index === 0} />
            <SceneText scene={scene} first={index === 0} />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="About PrimePart"
      className="relative h-[360svh] bg-[#060A0F] text-white lg:h-[480svh]"
    >
      <div className="sticky top-0 h-[100svh] min-h-[540px] w-full overflow-hidden">
        {scenes.map((scene, index) => (
          <FlyingScene
            key={scene.kicker}
            scene={scene}
            index={index}
            camera={camera}
          />
        ))}

        <Dust />

        {/* Keeps the menu readable while scenes pass behind it */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-[#060A0F]/90 via-[#060A0F]/60 to-transparent"
        />

        {/* Counter + step controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-5 pb-5 text-[#FFC72C] sm:px-6 sm:pb-7 xl:px-10">
          <p className="font-[family-name:var(--font-wide)] text-xl font-bold tabular-nums sm:text-2xl">
            <span className="sr-only">Scene </span>
            {String(current + 1).padStart(2, "0")}
            <span className="ml-1.5 text-[11px] font-medium text-white/60">
              /{String(scenes.length).padStart(2, "0")}
            </span>
          </p>
          <div className="pointer-events-auto flex items-center">
            <button
              type="button"
              aria-label="Previous scene"
              disabled={current === 0}
              onClick={() => goTo(current - 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowUp className="h-[18px] w-[18px]" />
            </button>
            <span aria-hidden className="mx-1 h-5 w-px bg-white/25" />
            <button
              type="button"
              aria-label={current === LAST ? "Continue to our story" : "Next scene"}
              onClick={() => {
                if (current < LAST) return goTo(current + 1);
                const next = document.getElementById("story");
                if (!next) return;
                const lenis = getLenis();
                if (lenis) lenis.scrollTo(next);
                else next.scrollIntoView();
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
            >
              <ArrowDown className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Fades and scales one scene according to its distance from the camera. */
function FlyingScene({
  scene,
  index,
  camera,
}: {
  scene: Scene;
  index: number;
  camera: MotionValue<number>;
}) {
  const first = index === 0;
  const last = index === LAST;

  // Key positions: begin arriving, settled, begin leaving, gone.
  const arrive = index - 0.55;
  const settled = index - 0.04;
  const leave = index + REST;
  const gone = index + 0.8;

  const enter = first ? 1 : 0;
  const keys = [arrive, settled, leave, gone];

  const opacity = useTransform(
    camera,
    [arrive, index - 0.22, index + 0.5, gone],
    [enter, 1, 1, last ? 1 : 0],
  );
  const visibility = useTransform(camera, (value) =>
    (first || value > arrive) && (last || value < gone) ? "visible" : "hidden",
  );
  const frameScale = useTransform(
    camera,
    keys,
    [first ? 1 : 0.72, 1, last ? 1 : 1.05, last ? 1 : 4.6],
  );
  const backdropScale = useTransform(
    camera,
    keys,
    [first ? 1.04 : 1.3, 1.04, last ? 1.04 : 1.07, last ? 1.04 : 1.75],
  );
  const textScale = useTransform(
    camera,
    keys,
    [first ? 1 : 0.55, 1, last ? 1 : 1.03, last ? 1 : 5],
  );
  const textOpacity = useTransform(
    camera,
    [index - 0.36, settled, index + 0.42, index + 0.68],
    [enter, 1, 1, last ? 1 : 0],
  );
  return (
    <motion.div
      style={{ opacity, visibility, zIndex: scenes.length - index }}
      className="absolute inset-0"
    >
      <SceneArt
        scene={scene}
        priority={first}
        frameScale={frameScale}
        backdropScale={backdropScale}
      />
      <motion.div
        style={{ scale: textScale, opacity: textOpacity }}
        className="absolute inset-0"
      >
        <SceneText scene={scene} first={first} />
      </motion.div>
    </motion.div>
  );
}

function SceneArt({
  scene,
  priority,
  frameScale,
  backdropScale,
}: {
  scene: Scene;
  priority: boolean;
  frameScale?: MotionValue<number>;
  backdropScale?: MotionValue<number>;
}) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <motion.div style={{ scale: backdropScale }} className="absolute inset-0 will-change-transform">
        <Image
          src={scene.backdrop}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 1023px) 160vh, 100vw"
          className="object-cover"
          style={{ objectPosition: scene.focus }}
        />
        {/* Keeps the gold headline readable over bright machinery */}
        <div className="absolute inset-0 bg-[#060A0F]/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,10,15,0.55)_0%,rgba(6,10,15,0.1)_60%)]" />
      </motion.div>
      <motion.div
        style={{ scale: frameScale, x: "-50%", y: "-50%" }}
        // The spread shadow fills everything outside the square frame.
        className="absolute left-1/2 top-1/2 h-[max(100vw,100svh)] w-[max(100vw,100svh)] will-change-transform shadow-[0_0_0_100vmax_#060A0F]"
      >
        <Image
          src={scene.frame}
          alt=""
          fill
          priority={priority}
          sizes="max(100vw, 100vh)"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

function SceneText({ scene, first }: { scene: Scene; first: boolean }) {
  const Heading = first ? "h1" : "p";
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
      <Heading>
        <span className="block font-[family-name:var(--font-serif)] text-[clamp(1.1rem,1.7vw,1.9rem)] italic text-[#FFD98A]">
          {scene.kicker}{" "}
        </span>
        <span className="mt-2 block font-[family-name:var(--font-wide)] text-[clamp(1.85rem,min(8.6vw,13svh),3.6rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[#F7B500] [text-shadow:0_4px_40px_rgba(0,0,0,0.65)] lg:text-[clamp(3.6rem,min(6.2vw,13svh),8rem)]">
          {scene.title.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </span>
      </Heading>
      <a
        href={scene.cta.href}
        className="mt-6 inline-flex min-h-11 items-center rounded-sm border border-[#F7B500]/45 bg-black/35 px-7 font-[family-name:var(--font-wide)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFC72C] transition-colors duration-300 hover:border-[#F7B500] hover:bg-[#F7B500] hover:text-[#15100A] lg:mt-8"
      >
        {scene.cta.label}
      </a>
    </div>
  );
}

/** Sparks of workshop dust drifting through the light. */
function Dust() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {Array.from({ length: 10 }, (_, index) => (
        <span
          key={index}
          className="about-dust absolute rounded-full bg-[#FFD27A]"
          style={{
            left: `${(index * 37 + 11) % 97}%`,
            top: `${(index * 53 + 23) % 92}%`,
            width: 2 + (index % 3),
            height: 2 + (index % 3),
            animationDelay: `${-index * 1.3}s`,
            animationDuration: `${9 + (index % 5) * 2}s`,
          }}
        />
      ))}
    </div>
  );
}
