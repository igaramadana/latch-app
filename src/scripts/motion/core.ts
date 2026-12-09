import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

export type Cleanup = () => void;

export interface MotionContext {
  paused: boolean;
  skipHeroIntro: boolean;
  isNavigation: boolean;
}

export const EASE = "power3.out";
export const HEADER_STAGGER = 0.14;
export const HEADER_DURATION = 0.75;
export const HEADER_Y = 22;
export const REVEAL_START = "top 70%";
export const REVEAL_FOLD = 0.7;

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
