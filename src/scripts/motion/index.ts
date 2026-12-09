import { ScrollTrigger, reducedMotion, type Cleanup, type MotionContext } from "./core";
import { animateMenuToggle, initSharedMotion } from "./shared";

export { animateMenuToggle };

interface MotionModule {
  initMotionModule: (ctx: MotionContext) => Cleanup[];
}

interface RouteMotionLoader {
  selector: string;
  load: () => Promise<MotionModule>;
}

const ROUTE_LOADERS: RouteMotionLoader[] = [
  {
    selector:
      "[data-hero-title], [data-howitworks], [data-why], [data-why-art], [data-use-cases], [data-impact], [data-features]",
    load: () => import("./home"),
  },
  {
    selector:
      "[data-platform-hero], [data-overview], [data-capabilities], [data-key-benefits], [data-hiw], [data-who-we-serve]",
    load: () => import("./platform"),
  },
  {
    selector: "[data-sol-hero], [data-sol-overview], [data-sol-features], [data-sol-usecase]",
    load: () => import("./solutions"),
  },
  {
    selector: "[data-pricing-hero], [data-compare-plans], [data-testimonial]",
    load: () => import("./pricing"),
  },
  {
    selector: "[data-faq]",
    load: () => import("./faq"),
  },
  {
    selector: "[data-res-hero], [data-res-blog], [data-blog-detail]",
    load: () => import("./resources"),
  },
  {
    selector: "[data-car-hero], [data-perks], [data-process], [data-roles]",
    load: () => import("./careers"),
  },
  {
    selector: "[data-login], [data-signup]",
    load: () => import("./auth"),
  },
];

export function initMotion({ isNavigation = false }: { isNavigation?: boolean } = {}): Cleanup {
  const paused = document.hidden || reducedMotion();
  // On ClientRouter navigations, the View Transition already glides the new
  // above-the-fold view in. Skipping the initial hide-and-reveal on top hero
  // sections avoids a jarring double-fade flash right after the swap.
  const ctx: MotionContext = {
    paused,
    skipHeroIntro: paused || isNavigation,
    isNavigation,
  };

  let disposed = false;
  const teardowns: Cleanup[] = [...initSharedMotion(ctx)];
  let refreshRaf = requestAnimationFrame(() => {
    if (!disposed) ScrollTrigger.refresh();
  });

  const activeLoaders = ROUTE_LOADERS.filter(({ selector }) => document.querySelector(selector));

  if (activeLoaders.length > 0) {
    void Promise.all(activeLoaders.map(({ load }) => load())).then((modules) => {
      if (disposed) return;

      for (const mod of modules) {
        teardowns.push(...mod.initMotionModule(ctx));
      }

      cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    });
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(refreshRaf);
    teardowns.forEach((fn) => fn());
  };
}
