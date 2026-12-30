// One animation loop for the whole page. Components subscribe while they are on screen, so nothing runs for what
// nobody sees, and the browser already stops the loop in a hidden tab.

export interface Frame {
  /** Seconds since the page opened. */
  time: number;
  dt: number;
  /** Smoothed scroll position and speed in pixels. */
  scroll: number;
  speed: number;
  /** Smoothed mouse position, -1 to 1 from the middle of the window. */
  x: number;
  y: number;
}

type Listener = (frame: Frame) => void;

const listeners = new Set<Listener>();
const target = { x: 0, y: 0 };
const frame: Frame = { time: 0, dt: 0, scroll: 0, speed: 0, x: 0, y: 0 };
let handle = 0;
let last = 0;
let slow = 0;
let counted = 0;

/** True once the device has shown that it can't keep up. The sky then stops moving, the rest goes on. */
export let struggling = false;

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function onPointer(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  target.x = (e.clientX / window.innerWidth) * 2 - 1;
  target.y = (e.clientY / window.innerHeight) * 2 - 1;
}

function tick(now: number) {
  const elapsed = (now - last) / 1000;
  last = now;
  frame.dt = Math.min(0.05, elapsed || 0.016);
  frame.time = now / 1000;
  // A long gap is a tab that was in the background, not a slow device.
  if (!struggling && elapsed < 0.25 && now > 4000) {
    counted++;
    if (elapsed > 0.03) slow++;
    if (counted >= 90) {
      struggling = slow > 54;
      counted = slow = 0;
    }
  }
  const before = frame.scroll;
  frame.scroll += (window.scrollY - frame.scroll) * Math.min(1, frame.dt * 9);
  frame.speed += ((frame.scroll - before) / frame.dt - frame.speed) * 0.12;
  frame.x += (target.x - frame.x) * Math.min(1, frame.dt * 4);
  frame.y += (target.y - frame.y) * Math.min(1, frame.dt * 4);
  listeners.forEach((listener) => listener(frame));
  handle = requestAnimationFrame(tick);
}

/** Calls the listener on every frame. With reduced motion it is called once, so the scene is drawn but stands still. */
export function subscribe(listener: Listener): () => void {
  if (prefersStill()) {
    listener({ ...frame, time: 12, scroll: window.scrollY });
    return () => {};
  }
  if (!listeners.size) {
    window.addEventListener("pointermove", onPointer);
    frame.scroll = window.scrollY;
    last = performance.now();
    handle = requestAnimationFrame(tick);
  }
  listeners.add(listener);
  return () => {
    if (!listeners.delete(listener) || listeners.size) return;
    window.removeEventListener("pointermove", onPointer);
    cancelAnimationFrame(handle);
  };
}

/** Like `subscribe`, but only while the element is near the screen. */
export function subscribeInView(element: Element, listener: Listener): () => void {
  let stop: (() => void) | null = null;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) stop ??= subscribe(listener);
      else {
        stop?.();
        stop = null;
      }
    },
    { rootMargin: "20%" },
  );
  observer.observe(element);
  return () => {
    observer.disconnect();
    stop?.();
  };
}
