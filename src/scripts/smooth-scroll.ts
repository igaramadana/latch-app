import Lenis from "lenis";
import { gsap, ScrollTrigger, reducedMotion } from "./motion/core";

// GSAP's ticker drives Lenis so both share one rAF. Skip on reduced-motion
// preferences or bare auth views where smooth scroll inertia adds overhead
// without benefit.
export function initSmoothScroll(): () => void {
  if (reducedMotion() || document.body.dataset.bare === "true") {
    return () => {};
  }

  const lenis = new Lenis({
    autoRaf: false,
    anchors: true,
    duration: 1.1,
    stopInertiaOnNavigate: true,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number) => {
    // GSAP's ticker reports seconds; Lenis expects milliseconds.
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(raf);
  // Scroll is already smoothed, so lag smoothing would add a second delay.
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(raf);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.off("scroll", ScrollTrigger.update);
    lenis.destroy();
  };
}
