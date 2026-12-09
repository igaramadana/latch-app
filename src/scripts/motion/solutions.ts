import {
  gsap,
  SplitText,
  EASE,
  HEADER_STAGGER,
  HEADER_DURATION,
  REVEAL_START,
  REVEAL_FOLD,
  type Cleanup,
  type MotionContext,
} from "./core";

function solutionsHeroIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-sol-hero]");
  if (!section) return () => {};

  const eyebrow = section.querySelector<HTMLElement>("[data-sol-eyebrow]");
  const heading = section.querySelector<HTMLElement>("[data-sol-title]");
  const copy = section.querySelector<HTMLElement>("[data-sol-copy]");
  const ctas = gsap.utils.toArray<HTMLElement>("[data-sol-cta]", section);
  const art = section.querySelector<HTMLElement>("[data-sol-art]");

  if (!heading || paused) return () => {};

  let split: SplitText | null = null;
  let tl: gsap.core.Timeline | null = null;
  let float: gsap.core.Tween | null = null;

  const run = () => {
    split = SplitText.create(heading, { type: "lines", linesClass: "split-line" });

    tl = gsap.timeline({
      defaults: { ease: EASE, duration: 0.85 },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    if (eyebrow) {
      tl.fromTo(eyebrow, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.08);
    }

    tl.fromTo(
      split.lines,
      { yPercent: 110, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.95, stagger: 0.1, ease: "power4.out" },
      0.22,
    );

    if (copy) {
      tl.fromTo(
        copy,
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: HEADER_DURATION },
        0.38,
      );
    }

    if (ctas.length) {
      tl.fromTo(
        ctas,
        { autoAlpha: 0, y: 16, scale: 0.94 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.09, ease: "back.out(1.6)" },
        0.52,
      );
    }

    if (art) {
      tl.fromTo(
        art,
        { autoAlpha: 0, yPercent: 5, scale: 0.97 },
        { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1.3, ease: "power3.out" },
        0.55,
      );

      float = gsap.to(art, {
        y: -8,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2.1,
      });
    }
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    tl?.kill();
    float?.kill();
    split?.revert();
    gsap.set([eyebrow, copy, art, ...ctas].filter(Boolean), { clearProps: "all" });
  };
}

function solutionsOverviewIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-sol-overview]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-so-badge]");
  const title = section.querySelector<HTMLElement>("[data-so-title]");
  const sub = section.querySelector<HTMLElement>("[data-so-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-so-card]", section);
  const icons = gsap.utils.toArray<HTMLElement>("[data-so-icon]", section);
  const copies = gsap.utils.toArray<HTMLElement>("[data-so-copy]", section);

  if (!title || !cards.length) return () => {};

  // On tall viewports the section is already on screen at load. Hiding it first
  // would flash, so it plays a short in-place reveal instead of scrolling in.
  const onScreen = section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD;

  const header = [badge, title, sub].filter(Boolean) as HTMLElement[];

  gsap.set(header, { autoAlpha: onScreen ? 1 : 0, y: onScreen ? 0 : 24 });
  gsap.set(cards, { autoAlpha: onScreen ? 1 : 0, y: onScreen ? 0 : 32 });
  gsap.set(icons, { scale: onScreen ? 1 : 0.82, rotate: onScreen ? 0 : -6 });
  gsap.set(copies, { autoAlpha: onScreen ? 1 : 0, y: onScreen ? 0 : 16 });

  if (onScreen) {
    const intro = gsap.timeline({ defaults: { ease: EASE } });

    intro
      .from(
        icons,
        { scale: 0.8, rotate: -6, duration: 0.7, stagger: 0.09, ease: "back.out(1.7)" },
        0.1,
      )
      .from(copies, { autoAlpha: 0, y: 14, duration: 0.55, stagger: 0.09 }, 0.22)
      .from(cards, { y: 18, duration: 0.7, stagger: 0.08 }, 0);

    return () => {
      intro.kill();
      gsap.set([...header, ...cards, ...icons, ...copies], { clearProps: "all" });
    };
  }

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  tl.to(header, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0)
    .to(cards, { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.1 }, 0.42)
    .to(icons, { scale: 1, rotate: 0, duration: 0.7, stagger: 0.1, ease: "back.out(1.7)" }, 0.56)
    .to(copies, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 }, 0.64);

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([...header, ...cards, ...icons, ...copies], { clearProps: "all" });
  };
}

function solutionsFeaturesIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-sol-features]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-sf-badge]");
  const title = section.querySelector<HTMLElement>("[data-sf-title]");
  const sub = section.querySelector<HTMLElement>("[data-sf-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-sf-card]", section);
  const chips = gsap.utils.toArray<HTMLElement>("[data-sf-chip]", section);

  if (!title || !cards.length) return () => {};

  const header = [badge, title, sub].filter(Boolean) as HTMLElement[];

  // A reload while already scrolled here would flash the cards hidden first, so
  // this section plays in place when it is on screen at load.
  const onScreen = section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD;

  gsap.set(header, { autoAlpha: onScreen ? 1 : 0, y: onScreen ? 0 : 22 });
  gsap.set(cards, { autoAlpha: onScreen ? 1 : 0, y: onScreen ? 0 : 30 });

  if (onScreen) {
    const intro = gsap.timeline({ defaults: { ease: EASE } });

    intro
      .from(cards, { y: 16, duration: 0.7, stagger: 0.09 }, 0.06)
      .from(
        chips,
        { autoAlpha: 0, y: 10, scale: 0.96, duration: 0.45, stagger: 0.06, ease: "back.out(1.6)" },
        0.3,
      );

    return () => {
      intro.kill();
      gsap.set([...header, ...cards, ...chips], { clearProps: "all" });
    };
  }

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  tl.to(header, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0)
    .to(cards, { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.12 }, 0.42)
    // Chips read as results appearing after the argument, so they land last.
    .from(
      chips,
      { autoAlpha: 0, y: 10, scale: 0.96, duration: 0.45, stagger: 0.06, ease: "back.out(1.6)" },
      0.66,
    );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([...header, ...cards, ...chips], { clearProps: "all" });
  };
}

function solutionsUseCaseIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-sol-usecase]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-su-badge]");
  const title = section.querySelector<HTMLElement>("[data-su-title]");
  const sub = section.querySelector<HTMLElement>("[data-su-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-su-card]", section);
  const icons = gsap.utils.toArray<HTMLElement>("[data-su-icon]", section);

  if (!title || !cards.length) return () => {};

  const header = [badge, title, sub].filter(Boolean) as HTMLElement[];

  // Same guard as the sibling sections: never hide what is already on screen.
  const onScreen = section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD;

  gsap.set(header, { autoAlpha: onScreen ? 1 : 0, y: onScreen ? 0 : 22 });
  gsap.set(cards, { autoAlpha: onScreen ? 1 : 0, y: onScreen ? 0 : 28 });
  gsap.set(icons, { scale: onScreen ? 1 : 0.85 });

  const parts = [...header, ...cards, ...icons];

  if (onScreen) {
    const intro = gsap.timeline({ defaults: { ease: EASE } });

    intro
      .from(cards, { y: 16, duration: 0.7, stagger: 0.07 }, 0.05)
      .from(icons, { scale: 0.85, duration: 0.5, stagger: 0.07, ease: "back.out(1.7)" }, 0.2);

    return () => {
      intro.kill();
      gsap.set(parts, { clearProps: "all" });
    };
  }

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  tl.to(header, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0)
    // Six cards in reading order; a 0.07 stagger keeps the grid from pulsing.
    .to(cards, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 }, 0.42)
    .to(icons, { scale: 1, duration: 0.6, stagger: 0.07, ease: "back.out(1.7)" }, 0.56);

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set(parts, { clearProps: "all" });
  };
}

export function initMotionModule({ paused, skipHeroIntro }: MotionContext): Cleanup[] {
  return [
    solutionsHeroIntro(skipHeroIntro),
    solutionsOverviewIntro(paused),
    solutionsFeaturesIntro(paused),
    solutionsUseCaseIntro(paused),
  ];
}
