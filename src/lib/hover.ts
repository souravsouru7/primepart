import type { MouseEvent } from "react";

/**
 * Browsers also report the mouse as "over" things that merely scroll under
 * it. Acting only on real movement keeps lists still while scrolling.
 */
export function moved(event: MouseEvent) {
  return event.movementX !== 0 || event.movementY !== 0;
}
