import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

let registered = false;

function ensureRegistered() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/**
 * Runs a GSAP setup scoped to `scope`, only for visitors who accept motion.
 * Everything created inside is reverted on unmount or when the preference changes.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (root: HTMLElement) => void,
  deps: ReadonlyArray<unknown> = [],
) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    ensureRegistered();
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      setup(root);
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Fades up every `[data-reveal]` element inside `root` as it enters the viewport. */
export function revealOnScroll(root: HTMLElement) {
  const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
  if (items.length === 0) return;
  gsap.set(items, { opacity: 0, y: 28 });
  ScrollTrigger.batch(items, {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        overwrite: true,
      }),
  });
}

export function prefersMotion() {
  return typeof window !== "undefined" && window.matchMedia(MOTION_OK).matches;
}

export { gsap, ScrollTrigger };
