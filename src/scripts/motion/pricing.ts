import {
  gsap,
  SplitText,
  EASE,
  HEADER_STAGGER,
  HEADER_DURATION,
  HEADER_Y,
  REVEAL_START,
  REVEAL_FOLD,
  type Cleanup,
  type MotionContext,
} from "./core";

function pricingHeroIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-pricing-hero]");
  if (!section) return () => {};

  const eyebrow = section.querySelector<HTMLElement>("[data-pr-eyebrow]");
  const title = section.querySelector<HTMLElement>("[data-pr-title]");
  const sub = section.querySelector<HTMLElement>("[data-pr-sub]");
  const toggle = section.querySelector<HTMLElement>("[data-pr-toggle]");
  const pattern = section.querySelector<HTMLElement>("[data-pr-pattern]");
  const heads = gsap.utils.toArray<HTMLElement>("[data-pr-head]", section);
  const arts = gsap.utils.toArray<HTMLElement>("[data-pr-art]", section);
  const rows = gsap.utils.toArray<HTMLElement>("[data-pr-feature]", section);
  const ctas = gsap.utils.toArray<HTMLElement>("[data-pr-cta]", section);

  if (!title || paused) return () => {};

  let split: SplitText | null = null;
  let tl: gsap.core.Timeline | null = null;
  let float: gsap.core.Tween | null = null;

  const run = () => {
    split = SplitText.create(title, { type: "lines", linesClass: "split-line" });

    tl = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    if (pattern) {
      tl.fromTo(
        pattern,
        { autoAlpha: 0, yPercent: 4 },
        { autoAlpha: 1, yPercent: 0, duration: 1.4, ease: "power2.out" },
        0,
      );
    }

    if (eyebrow) {
      tl.fromTo(eyebrow, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.08);
    }

    tl.fromTo(
      split.lines,
      { yPercent: 110, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.95, stagger: 0.1, ease: "power4.out" },
      0.22,
    );

    if (sub)
      tl.fromTo(
        sub,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: HEADER_DURATION },
        0.38,
      );
    if (toggle) tl.fromTo(toggle, { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0 }, 0.48);

    // Cards rise in reading order, then their artwork settles.
    tl.fromTo(
      heads,
      { autoAlpha: 0, y: 26 },
      { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.1 },
      0.5,
    )
      .fromTo(
        arts,
        { autoAlpha: 0, scale: 0.9, y: 12 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        0.66,
      )
      .fromTo(
        rows,
        { autoAlpha: 0, x: -10 },
        { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.03 },
        0.72,
      )
      .fromTo(
        ctas,
        { autoAlpha: 0, y: 12, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.09, ease: "back.out(1.6)" },
        0.9,
      );

    if (arts.length) {
      float = gsap.to(arts, {
        y: -6,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
        delay: 2.2,
      });
    }
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    tl?.kill();
    float?.kill();
    split?.revert();
    gsap.set(
      [eyebrow, sub, toggle, pattern, ...heads, ...arts, ...rows, ...ctas].filter(
        Boolean,
      ) as HTMLElement[],
      { clearProps: "all" },
    );
  };
}

function comparePlansIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-compare-plans]");
  if (!section) return () => {};

  const title = section.querySelector<HTMLElement>("[data-cp-title]");
  const sub = section.querySelector<HTMLElement>("[data-cp-sub]");
  const layers = gsap.utils.toArray<HTMLElement>("[data-cp-art-layer]", section);
  const rows = gsap.utils.toArray<HTMLTableRowElement>("[data-cp-row]", section);
  const hints = gsap.utils.toArray<HTMLElement>("[data-cp-hint-panel]", section);
  const strip = section.querySelector<HTMLElement>("[data-cp-scroll]");

  if (!title || paused) return () => {};

  let split: SplitText | null = null;
  let drift: gsap.core.Tween | null = null;

  const onScreen = section.getBoundingClientRect().top <= window.innerHeight * 0.85;
  if (onScreen) return () => {};

  const run = () => {
    split = SplitText.create(title, { type: "lines", linesClass: "split-line" });

    const tl = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
      onComplete: () => {
        // Restoring the unsplit heading keeps the text reflowable on resize.
        split?.revert();
        split = null;
      },
    });

    tl.fromTo(
      split.lines,
      { yPercent: 110, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.85, stagger: 0.08, ease: "power4.out" },
      0,
    )
      .fromTo(
        sub,
        { autoAlpha: 0, y: HEADER_Y },
        { autoAlpha: 1, y: 0, duration: HEADER_DURATION },
        HEADER_STAGGER,
      )
      .fromTo(
        layers,
        { autoAlpha: 0, y: 18, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.09, ease: "power2.out" },
        0.24,
      )
      .fromTo(
        rows,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.055 },
        0.34,
      );

    // Idle drift, started only once the entrance has settled.
    if (layers.length) {
      drift = gsap.to(layers, {
        y: (index) => (index === layers.length - 1 ? -8 : -4),
        duration: 4.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.35,
      });
    }
  };

  // Core parallax on the illustration, scrubbed rather than looped so it stops
  // costing frames when the section is off screen.
  const artTween = layers.length
    ? gsap.fromTo(
        layers,
        { yPercent: 4 },
        {
          yPercent: -4,
          ease: "none",
          scrollTrigger: { trigger: layers[0], start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      )
    : null;

  const cleanups: Array<() => void> = [];

  // Only a table that actually overflows should be reachable by Tab; otherwise
  // the container becomes a dead tab stop on wide screens.
  if (strip) {
    const sync = () => {
      const scrollable = strip.scrollWidth > strip.clientWidth + 1;
      if (scrollable) strip.setAttribute("tabindex", "0");
      else strip.removeAttribute("tabindex");
      strip.classList.toggle("cp-has-overflow", scrollable);
    };

    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(strip);
    const onResize = () => sync();
    window.addEventListener("resize", onResize);

    cleanups.push(() => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    });
  }

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    split?.revert();
    drift?.kill();
    artTween?.scrollTrigger?.kill();
    artTween?.kill();
    cleanups.forEach((fn) => fn());
    gsap.set([sub, ...layers, ...rows, ...hints].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };
}

function testimonialIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-testimonial]");
  if (!section || paused) return () => {};

  const text = section.querySelector<HTMLElement>("[data-tst-text]");
  const author = section.querySelector<HTMLElement>("[data-tst-author]");
  const avatar = section.querySelector<HTMLElement>(".tst-avatar");
  const stats = gsap.utils.toArray<HTMLElement>("[data-tst-stat]", section);
  if (!text || !stats.length) return () => {};

  // Already on screen at load: leave it alone rather than flashing a hidden state.
  if (section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD) return () => {};

  let split: SplitText | null = null;
  let tl: gsap.core.Timeline | null = null;

  const run = () => {
    split = SplitText.create(text, { type: "lines", linesClass: "split-line" });

    tl = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    // The quote reads first, then the attribution settles, then the proof points.
    tl.fromTo(
      split.lines,
      { yPercent: 110, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.95, stagger: 0.09, ease: "power4.out" },
      0,
    )
      .fromTo(
        avatar,
        { autoAlpha: 0, scale: 0.8 },
        { autoAlpha: 1, scale: 1, duration: 0.55, ease: "back.out(1.7)" },
        0.42,
      )
      .fromTo(author, { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.6 }, 0.46)
      .fromTo(
        stats,
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 },
        0.56,
      );
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    tl?.scrollTrigger?.kill();
    tl?.kill();
    split?.revert();
    gsap.set([text, author, avatar, ...stats].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };
}

export function initMotionModule({ paused, skipHeroIntro }: MotionContext): Cleanup[] {
  return [pricingHeroIntro(skipHeroIntro), comparePlansIntro(paused), testimonialIntro(paused)];
}
