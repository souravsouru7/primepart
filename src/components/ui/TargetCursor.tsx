"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useMedia, useReduced } from "./useMedia";

/** Gold target that trails the mouse and widens over anything clickable. */
export default function TargetCursor() {
  const mouse = useMedia("(hover: hover) and (pointer: fine)");
  const reduced = useReduced();
  const enabled = mouse && !reduced;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });
  const [hot, setHot] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element | null;
      setHot(Boolean(target?.closest?.("a, button, [data-target]")));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  const corner = "absolute h-2 w-2 border-[#F7B500]";
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[95]"
    >
      <motion.div
        animate={{ scale: hot ? 1.7 : 1, rotate: hot ? 45 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="relative -ml-4 -mt-4 h-8 w-8"
      >
        <span className={`${corner} left-0 top-0 border-l border-t`} />
        <span className={`${corner} right-0 top-0 border-r border-t`} />
        <span className={`${corner} bottom-0 left-0 border-b border-l`} />
        <span className={`${corner} bottom-0 right-0 border-b border-r`} />
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F7B500]" />
      </motion.div>
    </motion.div>
  );
}
