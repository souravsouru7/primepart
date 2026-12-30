"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BracketEdge } from "./Brackets";
import Logo from "./Logo";

const SESSION_KEY = "primepart:intro-seen";
/** A little longer than the CSS sequence, which ends at 2.7s. */
const LENGTH = 2900;

const photos = ["service-supply", "part-pump-motor", "piston-rod", "part-valve-set", "industry-mining"];

/**
 * Opening shown once per visit. Photos cut through a frame between PRIME and
 * PART, the last one lifts to show the page behind, and the frame opens out.
 *
 * It is all CSS ("Opening" in globals.css), so it starts with the first paint
 * and never waits for scripts. On Home the hero photo and title are already
 * part of the scene; other pages get plates and a title of their own. Any
 * scroll, tap or key press skips it.
 */
export default function Opening() {
  const pathname = usePathname();
  const [entry] = useState(pathname);
  const [done, setDone] = useState(false);
  const left = pathname !== entry;

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const finish = () => {
      root.classList.add("intro-skip");
      setDone(true);
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // storage blocked: the opening simply plays again next time
      }
    };
    const skip = left || root.classList.contains("intro-skip");
    // The sequence began with the first paint, which can be well before this.
    const painted = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? performance.now();
    const rest = Math.max(0, painted + LENGTH - performance.now());
    const timer = window.setTimeout(finish, skip ? 0 : rest);
    const events = ["wheel", "pointerdown", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, finish, { once: true, passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, finish));
    };
  }, [done, left]);

  if (done) return null;

  return (
    <div aria-hidden data-opening className="pointer-events-none fixed inset-0 z-[100] overflow-hidden text-white">
      {entry === "/" ? null : (
        <>
          <span className="opening-plate opening-plate-top" />
          <span className="opening-plate opening-plate-bottom" />
          <span className="opening-plate opening-plate-left" />
          <span className="opening-plate opening-plate-right" />
          <div className="opening-title absolute inset-0 flex items-center justify-center text-[18.2vw] font-light uppercase leading-none tracking-[-0.055em]">
            <span className="home-word-left relative py-[0.1em] pl-[0.14em]">
              <span className="absolute inset-y-0 left-0 text-[0.45em]"><BracketEdge side="left" /></span>
              Prime
            </span>
            <span className="home-word-right relative py-[0.1em] pr-[0.18em]">
              Part
              <span className="absolute inset-y-0 right-0 text-[0.45em]"><BracketEdge side="right" /></span>
            </span>
          </div>
        </>
      )}

      <div className="opening-frame absolute overflow-hidden rounded-[14px]">
        {photos.map((name, index) => (
          <div
            key={name}
            className="opening-photo absolute inset-0 overflow-hidden bg-[#131C28]"
            style={{ animationDelay: `${0.3 + index * 0.2}s` }}
          >
            <Image
              src={`/images/primepart/home/${name}.webp`}
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 1023px) 36vw, 24vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="opening-foot absolute inset-x-5 bottom-6 sm:inset-x-6 lg:bottom-8 xl:inset-x-10">
        <div className="flex items-end justify-between">
          <Logo variant="tagline" className="h-auto w-[132px] sm:w-[170px]" />
          <span className="opening-count text-[clamp(3.4rem,9vw,9rem)] font-light leading-[0.8] tracking-[-0.06em] tabular-nums" />
        </div>
        <span className="opening-line mt-5 block h-px origin-left bg-[#F7B500]" />
      </div>
    </div>
  );
}
