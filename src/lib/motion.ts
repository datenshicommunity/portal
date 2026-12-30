import { useSyncExternalStore } from "react";

// `data-motion` on <html> says whether anything may move. It is set before the first paint, so animations of a visitor who
// does not want them never start. CSS reads the same attribute.
const KEY = "motion";
const REDUCED = "(prefers-reduced-motion: reduce)";

export const MOTION_SCRIPT = `(function(){var m;try{m=localStorage.getItem("${KEY}")}catch(e){}document.documentElement.dataset.motion=m||(matchMedia("${REDUCED}").matches?"off":"on")})()`;

const listeners = new Set<() => void>();
let system: MediaQueryList | undefined;

export const isStill = () => document.documentElement.dataset.motion === "off";

function apply(still: boolean) {
  if (still === isStill()) return;
  document.documentElement.dataset.motion = still ? "off" : "on";
  listeners.forEach((listener) => listener());
}

/** The visitor's own choice. It wins over the setting of their system and is remembered. */
export function setStill(still: boolean) {
  try {
    localStorage.setItem(KEY, still ? "off" : "on");
  } catch {
    // Storage can be blocked. The choice then lasts until the page is left.
  }
  apply(still);
}

function followSystem({ matches }: MediaQueryListEvent) {
  try {
    if (localStorage.getItem(KEY)) return;
  } catch {}
  apply(matches);
}

export function onMotionChange(listener: () => void) {
  system ??= window.matchMedia(REDUCED);
  if (!listeners.size) system.addEventListener("change", followSystem);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) system?.removeEventListener("change", followSystem);
  };
}

export const useStill = () => useSyncExternalStore(onMotionChange, isStill, () => false);
