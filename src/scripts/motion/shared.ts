import {
  gsap,
  ScrollTrigger,
  SplitText,
  EASE,
  REVEAL_START,
  REVEAL_FOLD,
  reducedMotion,
  type Cleanup,
  type MotionContext,
} from "./core";

export function animateMenuToggle({
  toggle,
  menu,
  open,
  onClosed,
  skipPanel = false,
}: {
  toggle: HTMLButtonElement;
  menu: HTMLElement;
  open: boolean;
  onClosed?: () => void;
  skipPanel?: boolean;
}) {
  const bars = Array.from(toggle.querySelectorAll<HTMLElement>("[data-bar]"));
  const items = menu.querySelectorAll<HTMLElement>("[data-menu-item]");

  const angles = open ? [45, 0, -45] : [0, 0, 0];
  const middleOpacity = open ? 0 : 1;

  if (reducedMotion()) {
    bars.forEach((bar, i) => {
      gsap.set(bar, {
        rotation: angles[i],
        opacity: i === 1 ? middleOpacity : 1,
      });
    });
    gsap.set(items, { autoAlpha: 1, y: 0 });
    if (!open) onClosed?.();
    return;
  }

  bars.forEach((bar, i) => {
    gsap.to(bar, {
      rotation: angles[i],
      opacity: i === 1 ? middleOpacity : 1,
      duration: open ? 0.34 : 0.32,
      ease: open ? "power3.out" : "power3.inOut",
      delay: i * 0.02,
      overwrite: true,
    });
  });

  if (open) {
    gsap.set(menu, { pointerEvents: "auto" });
    gsap.fromTo(
      menu,
      { autoAlpha: 0, y: -12 },
      { autoAlpha: 1, y: 0, duration: 0.32, ease: EASE, overwrite: true },
    );
    gsap.fromTo(
      items,
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.42,
        stagger: 0.055,
        delay: 0.06,
        ease: EASE,
        overwrite: true,
      },
    );
  } else if (skipPanel) {
    gsap.set(menu, { clearProps: "opacity,visibility,transform,pointerEvents" });
    gsap.set(items, { clearProps: "opacity,visibility,transform" });
    onClosed?.();
  } else {
    gsap.set(menu, { pointerEvents: "none" });
    gsap.to(items, {
      autoAlpha: 0,
      y: -6,
      duration: 0.16,
      stagger: { each: 0.025, from: "end" },
      ease: "power2.in",
      overwrite: true,
    });
    gsap.to(menu, {
      autoAlpha: 0,
      y: -10,
      duration: 0.26,
      delay: 0.05,
      ease: "power2.in",
      overwrite: true,
      onComplete: () => {
        gsap.set(menu, { clearProps: "opacity,visibility,transform,pointerEvents" });
        gsap.set(items, { clearProps: "opacity,visibility,transform" });
        onClosed?.();
      },
    });
  }
}

function navScrollState(): () => void {
  const header = document.querySelector<HTMLElement>("[data-nav]");
  if (!header) return () => {};

  const sync = () => header.toggleAttribute("data-scrolled", window.scrollY > 8);
  sync();
  window.addEventListener("scroll", sync, { passive: true });

  return () => {
    window.removeEventListener("scroll", sync);
    header.removeAttribute("data-scrolled");
  };
}

function navHover(paused: boolean): () => void {
  const links = gsap.utils.toArray<HTMLElement>("[data-nav-link]");
  if (!links.length || paused) return () => {};

  const desktop = window.matchMedia("(min-width: 1025px)");
  const cleanups: Array<() => void> = [];

  const isActive = (link: HTMLElement) => link.getAttribute("aria-current") === "page";

  const settle = () => {
    links.forEach((link) => {
      if (isActive(link)) return;
      gsap.set(link.querySelector("[data-nav-label]"), { backgroundPositionX: "100%" });
    });
  };

  links.forEach((link) => {
    if (isActive(link)) return;

    const label = link.querySelector<HTMLElement>("[data-nav-label]");
    if (!label) return;

    const sweep = (to: string, duration: number, ease: string) => {
      if (!desktop.matches) return;
      gsap.to(label, { backgroundPositionX: to, duration, ease, overwrite: true });
    };

    const onEnter = () => sweep("0%", 0.45, "power2.out");
    const onLeave = () => sweep("100%", 0.3, "power2.in");

    link.addEventListener("pointerenter", onEnter);
    link.addEventListener("pointerleave", onLeave);
    link.addEventListener("focus", onEnter);
    link.addEventListener("blur", onLeave);

    cleanups.push(() => {
      link.removeEventListener("pointerenter", onEnter);
      link.removeEventListener("pointerleave", onLeave);
      link.removeEventListener("focus", onEnter);
      link.removeEventListener("blur", onLeave);
      gsap.killTweensOf(label);
      gsap.set(label, { clearProps: "backgroundPositionX" });
    });
  });

  settle();
  desktop.addEventListener("change", settle);

  return () => {
    desktop.removeEventListener("change", settle);
    cleanups.forEach((fn) => fn());
  };
}

let navPlayed = false;

function navIntro(paused: boolean): () => void {
  const header = document.querySelector<HTMLElement>("[data-nav]");
  if (!header) return () => {};

  const brand = header.querySelectorAll<HTMLElement>("[data-nav-item]");
  const links = header.querySelectorAll<HTMLElement>("[data-nav-link]");
  const cta = header.querySelectorAll<HTMLElement>("[data-nav-cta]");

  if (paused || navPlayed) return () => {};
  navPlayed = true;

  const tl = gsap.timeline({ defaults: { duration: 0.6, ease: EASE } });

  tl.fromTo(header, { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5 })
    .fromTo([brand, cta], { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: 0.04 }, "-=0.35")
    .fromTo(links, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.05 }, "-=0.4");

  return () => {
    tl.kill();
    gsap.set(header, { clearProps: "all" });
  };
}

function ctaHover(paused: boolean): () => void {
  if (paused) return () => {};

  const cleanups: Array<() => void> = [];

  gsap.utils.toArray<HTMLElement>("[data-cta-scale]").forEach((el) => {
    const tween = { duration: 0.3, ease: "power3", overwrite: "auto" } as const;

    const onEnter = () => gsap.to(el, { ...tween, scale: 1.04 });
    const onLeave = () => gsap.to(el, { ...tween, scale: 1 });

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    cleanups.push(() => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "scale" });
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

function scrollReveals(paused: boolean): () => void {
  if (paused) return () => {};

  const hidden = gsap.utils
    .toArray<HTMLElement>("[data-reveal]")
    .filter((el) => el.getBoundingClientRect().top > window.innerHeight * REVEAL_FOLD);

  if (!hidden.length) return () => {};

  gsap.set(hidden, { autoAlpha: 0, y: 32 });

  const triggers = ScrollTrigger.batch(hidden, {
    start: REVEAL_START,
    once: true,
    onEnter: (els) =>
      gsap.to(els, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: EASE,
        overwrite: true,
      }),
  });

  return () => {
    triggers.forEach((t) => t.kill());
    gsap.set(hidden, { clearProps: "all" });
  };
}

function ctaSectionMotion(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-cta]");
  if (!section) return () => {};

  const panel = section.querySelector<HTMLElement>("[data-cta-panel]");
  const title = section.querySelector<HTMLElement>("[data-cta-title]");
  const button = section.querySelector<HTMLElement>("[data-cta-button]");
  const glow = section.querySelector<HTMLElement>("[data-cta-glow]");
  const patterns = gsap.utils.toArray<HTMLElement>("[data-cta-pattern]", section);

  let split: SplitText | null = null;
  let intro: gsap.core.Timeline | null = null;
  const drifts: gsap.core.Tween[] = [];

  const teardown = () => {
    intro?.scrollTrigger?.kill();
    intro?.kill();
    drifts.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
    split?.revert();
    gsap.set([panel, title, button, glow, ...patterns].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };

  if (paused) return teardown;

  // ease: "none" keeps drift linear against scroll.
  patterns.forEach((tile, i) => {
    drifts.push(
      gsap.fromTo(
        tile,
        { yPercent: i === 0 ? -3 : 3 },
        {
          yPercent: i === 0 ? 3 : -3,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      ),
    );
  });

  const belowFold = section.getBoundingClientRect().top > window.innerHeight * REVEAL_FOLD;
  if (!belowFold) return teardown;

  const run = () => {
    if (title) {
      split = SplitText.create(title, { type: "lines", linesClass: "split-line" });
    }

    gsap.set(panel, { autoAlpha: 0, y: 32 });
    gsap.set(split ? split.lines : title, { autoAlpha: 0, yPercent: 110 });
    gsap.set(button, { autoAlpha: 0, y: 14 });
    gsap.set(glow, { autoAlpha: 0 });

    intro = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    intro
      .to(panel, { autoAlpha: 1, y: 0, duration: 0.9 }, 0)
      .to(
        split ? split.lines : title,
        { autoAlpha: 1, yPercent: 0, duration: 0.9, stagger: 0.09 },
        0.18,
      )
      .to(button, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.46)
      .to(glow, { autoAlpha: 1, duration: 1.2 }, 0.1);
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return teardown;
}

function footerMotion(paused: boolean): () => void {
  const footer = document.querySelector<HTMLElement>("[data-footer]");
  if (!footer) return () => {};

  const brand = footer.querySelector<HTMLElement>("[data-footer-brand]");
  const columns = gsap.utils.toArray<HTMLElement>("[data-footer-col]", footer);
  const bar = footer.querySelector<HTMLElement>("[data-footer-bar]");

  if (paused) return () => {};

  const intro = gsap.timeline({
    defaults: { ease: EASE, duration: 0.7 },
    scrollTrigger: { trigger: footer, start: "top 92%", once: true },
  });

  intro
    .from(brand, { autoAlpha: 0, y: 24 }, 0)
    .from(columns, { autoAlpha: 0, y: 24, stagger: 0.07 }, 0.1)
    .from(bar, { autoAlpha: 0 }, 0.4);

  return () => {
    intro?.scrollTrigger?.kill();
    intro?.kill();
    gsap.set([brand, ...columns, bar].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };
}

function trustedMarquee(paused: boolean): () => void {
  const track = document.querySelector<HTMLElement>("[data-marquee-track]");
  if (!track) return () => {};

  const list = track.querySelector<HTMLElement>("ul");
  if (!list) return () => {};

  const distance = () => list.getBoundingClientRect().width + 32;

  if (paused) return () => {};

  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    duration: 30,
    repeat: -1,
    repeatRefresh: true,
  });

  return () => {
    tween.kill();
    gsap.set(track, { clearProps: "all" });
  };
}

export function initSharedMotion({ paused }: MotionContext): Cleanup[] {
  return [
    navScrollState(),
    navIntro(paused),
    navHover(paused),
    ctaHover(paused),
    scrollReveals(paused),
    ctaSectionMotion(paused),
    footerMotion(paused),
    trustedMarquee(paused),
  ];
}
