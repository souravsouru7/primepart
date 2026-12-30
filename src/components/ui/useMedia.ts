"use client";

import { useSyncExternalStore } from "react";

/** Live media query; false during server rendering. */
export function useMedia(query: string) {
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

export const useReduced = () => useMedia("(prefers-reduced-motion: reduce)");
