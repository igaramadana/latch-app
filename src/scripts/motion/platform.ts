import {
  gsap,
  ScrollTrigger,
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

function platformHeroIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-platform-hero]");
  if (!section) return () => {};

  const eyebrow = section.querySelector<HTMLElement>("[data-ph-eyebrow]");
  const heading = section.querySelector<HTMLElement>("[data-ph-title]");
  const copy = section.querySelector<HTMLElement>("[data-ph-copy]");
  const ctas = gsap.utils.toArray<HTMLElement>("[data-ph-cta]", section);
  const art = section.querySelector<HTMLElement>("[data-ph-art]");
  const pattern = section.querySelector<HTMLElement>("[data-ph-pattern]");

  if (!heading || paused) return () => {};

  let split: SplitText | null = null;
  let tl: gsap.core.Timeline | null = null;
  let float: gsap.core.Tween | null = null;

  const run = () => {
    split = SplitText.create(heading, { type: "lines", linesClass: "split-line" });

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
        { autoAlpha: 0, yPercent: 6, scale: 0.975 },
        { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1.2, ease: "power3.out" },
        0.5,
      );

      float = gsap.to(art, {
        y: -10,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.9,
      });
    }
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    tl?.kill();
    float?.kill();
    split?.revert();
    gsap.set([eyebrow, copy, art, pattern, ...ctas].filter(Boolean), {
      clearProps: "all",
    });
  };
}

function overviewIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-overview]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-ov-badge]");
  const title = section.querySelector<HTMLElement>("[data-ov-title]");
  const sub = section.querySelector<HTMLElement>("[data-ov-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-ov-card]", section);
  if (!title || !cards.length) return () => {};

  // Already on screen at load: leave it alone rather than flashing a hidden state.
  if (section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD) return () => {};

  const parts = [badge, title, sub].filter(Boolean) as HTMLElement[];

  gsap.set(parts, { autoAlpha: 0, y: HEADER_Y });
  gsap.set(cards, { autoAlpha: 0, y: 40 });

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  tl.to(parts, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0).to(
    cards,
    { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 },
    0.42,
  );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([...parts, ...cards], { clearProps: "all" });
  };
}

function capabilitiesIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-capabilities]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-cap-badge]");
  const title = section.querySelector<HTMLElement>("[data-cap-title]");
  const sub = section.querySelector<HTMLElement>("[data-cap-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-cap-card]", section);
  if (!title || !cards.length) return () => {};

  // Already on screen at load: leave it alone rather than flashing a hidden state.
  if (section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD) return () => {};

  const parts = [badge, title, sub].filter(Boolean) as HTMLElement[];
  const arts = cards
    .map((card) => card.querySelector<HTMLElement>("img"))
    .filter(Boolean) as HTMLElement[];

  gsap.set(parts, { autoAlpha: 0, y: HEADER_Y });
  gsap.set(cards, { autoAlpha: 0, y: 44 });
  gsap.set(arts, { scale: 0.94, transformOrigin: "50% 50%" });

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  tl.to(parts, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0)
    .to(cards, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.14 }, 0.42)
    .to(arts, { scale: 1, duration: 1.1, stagger: 0.14, ease: "power2.out" }, "<0.1");

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([...parts, ...cards, ...arts], { clearProps: "all" });
  };
}

function keyBenefitsIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-key-benefits]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-kb-badge]");
  const title = section.querySelector<HTMLElement>("[data-kb-title]");
  const sub = section.querySelector<HTMLElement>("[data-kb-sub]");
  const art = section.querySelector<HTMLElement>("[data-kb-art]");
  const items = gsap.utils.toArray<HTMLElement>("[data-kb-item]", section);
  if (!title || !items.length) return () => {};

  // Already on screen at load: leave it alone rather than flashing a hidden state.
  if (section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD) return () => {};

  const parts = [badge, title, sub].filter(Boolean) as HTMLElement[];

  gsap.set(parts, { autoAlpha: 0, y: HEADER_Y });
  gsap.set(art, { autoAlpha: 0, scale: 0.97, transformOrigin: "50% 50%" });
  gsap.set(items, { autoAlpha: 0, y: 20 });

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  tl.to(parts, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0)
    .to(art, { autoAlpha: 1, scale: 1, duration: 1, ease: "power3.out" }, 0.42)
    .to(items, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.5);

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([...parts, art, ...items].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };
}

function howItWorksStepsMotion(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-hiw]");
  if (!section) return () => {};

  const track = section.querySelector<HTMLElement>("[data-hiw-track]");
  const badge = section.querySelector<HTMLElement>("[data-hiw-badge]");
  const title = section.querySelector<HTMLElement>("[data-hiw-title]");
  const sub = section.querySelector<HTMLElement>("[data-hiw-sub]");
  const lineFill = section.querySelector<HTMLElement>("[data-hiw-line-fill]");
  const list = section.querySelector<HTMLElement>("[data-hiw-list]");
  const fade = section.querySelector<HTMLElement>("[data-hiw-fade]");
  const steps = gsap.utils.toArray<HTMLElement>("[data-hiw-step]", section);

  const nodes = steps.map((step) => step.querySelector<HTMLElement>("[data-hiw-node]"));
  const icons = steps.map((step) => step.querySelector<HTMLElement>("[data-hiw-icon-active]"));

  if (!track || !steps.length || !lineFill) return () => {};

  const ACTIVE = "#5E71FF";
  const IDLE = "#E3E8EF";
  const FUTURE_BLUR = [0, 0.25, 0.6, 1.2];
  const n = steps.length;
  let active = 0;

  const placeLine = () => {
    const segment = lineSegmentUpTo(active);
    gsap.set(lineFill, { top: segment.top, height: segment.height });
  };

  // Where the white gradient starts: at the bottom of the active block (node
  // plus copy, not the node alone), so the description being read is never
  // washed. Measuring the node instead cut into it by 20-44px.
  const fadeFor = (index: number) => {
    if (!list || !nodes[index]) return 16;
    const box = list.getBoundingClientRect();
    if (!box.height) return 16;
    // The whole active block, not just its node: the fade must never wash the
    // description the reader is on.
    const block = steps[index].getBoundingClientRect();
    return Math.min(100, ((block.bottom - box.top) / box.height) * 100);
  };

  // Progressive completion: every step up to `last` is lit. Scroll unlocks
  // them one by one, so the bottom of the track shows them all active.
  const paintUpTo = (last: number, duration: number) => {
    const ease = "power2.out";

    steps.forEach((step, index) => {
      const reached = index <= last;
      const ahead = index - last;
      const depth = Math.min(Math.abs(ahead), FUTURE_BLUR.length - 1);
      const blur = ahead > 0 ? FUTURE_BLUR[depth] : 0;

      gsap.to(step, { opacity: 1, filter: `blur(${blur}px)`, duration, ease, overwrite: "auto" });
      gsap.to(nodes[index], {
        backgroundColor: reached ? ACTIVE : IDLE,
        duration,
        ease,
        overwrite: "auto",
      });
      gsap.to(icons[index], { opacity: reached ? 1 : 0, duration, overwrite: "auto" });
    });

    const segment = lineSegmentUpTo(last);
    gsap.to(lineFill, {
      top: segment.top,
      height: segment.height,
      duration: duration * 1.3,
      ease: "power3.inOut",
      overwrite: "auto",
    });

    if (fade) {
      gsap.to(fade, {
        "--hiw-fade": fadeFor(Math.min(last, n - 1)),
        duration,
        ease: "power2.inOut",
        overwrite: "auto",
      });
    }
  };

  // Fill from the top of the line through the last reached node.
  const lineSegmentUpTo = (last: number) => {
    const line = lineFill.parentElement;
    if (!line || !nodes.length) return { top: 0, height: 0 };
    const box = line.getBoundingClientRect();
    const node = nodes[Math.min(Math.max(last, 0), n - 1)];
    if (!node) return { top: 0, height: 0 };
    const nb = node.getBoundingClientRect();
    return { top: 0, height: Math.max(0, nb.bottom - box.top) };
  };

  // Step one is the resting state of the design, so paint it before any
  // ScrollTrigger exists: a deep link or a killed timeline still looks right.
  gsap.set(nodes[0], { backgroundColor: ACTIVE });
  gsap.set(icons[0], { opacity: 1 });
  placeLine();
  gsap.set(lineFill, { height: 0 });

  if (paused) {
    // No tween will ever run here, so place the gradient by hand or it would
    // fall back to a value that washes the active description.
    fade?.style.setProperty("--hiw-fade", String(fadeFor(0)));
    return () => {};
  }

  ScrollTrigger.addEventListener("refresh", placeLine);

  const header = gsap.timeline({
    defaults: { ease: EASE, duration: HEADER_DURATION },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  header.from(
    [badge, title, sub].filter(Boolean) as HTMLElement[],
    { autoAlpha: 0, y: HEADER_Y, stagger: HEADER_STAGGER },
    0,
  );

  const mm = gsap.matchMedia();

  // The stage is sticky, not pinned: the track behind it is five viewports, so
  // every step owns exactly one viewport of scrolling. Matches the media query
  // in HowItWorksSteps.astro, including the 1080px height floor: below it the
  // fr rows squash the design's 190 / 198 / 194 gaps.
  mm.add("(min-width: 1025px) and (min-height: 1080px)", () => {
    // One step lit at rest; scrolling unlocks the rest cumulatively, so the
    // bottom of the track shows every number active. The step trigger is a
    // plain onUpdate (no scrub) so it fires on every scroll event; the fill
    // line below scrubs through its own tween.
    paintUpTo(0, 0);

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const last = Math.min(n - 1, Math.max(0, Math.round(self.progress * (n - 1))));
        if (last === active) return;
        active = last;
        paintUpTo(last, 0);
      },
    });

    const fillTween = gsap.fromTo(
      lineFill,
      { height: 0 },
      {
        height: () => lineSegmentUpTo(n - 1).height,
        ease: "none",
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      },
    );

    return () => {
      trigger.kill();
      fillTween.scrollTrigger?.kill();
      fillTween.kill();
    };
  });

  // No sticky stage here, so the steps scroll past the viewport centre and the
  // one crossing it becomes active.
  mm.add("(max-width: 1024px), (min-width: 1025px) and (max-height: 1079px)", () => {
    paintUpTo(0, 0);

    const focus = (index: number) => {
      if (index === active) return;
      active = index;
      paintUpTo(index, 0.6);
    };

    const triggers = steps.map((step, index) =>
      ScrollTrigger.create({
        trigger: step,
        start: "top center",
        end: "bottom center",
        onEnter: () => focus(index),
        onEnterBack: () => focus(index),
      }),
    );

    return () => triggers.forEach((trigger) => trigger.kill());
  });

  return () => {
    ScrollTrigger.removeEventListener("refresh", placeLine);
    mm.revert();
    header.scrollTrigger?.kill();
    header.kill();
    gsap.set(
      [badge, title, sub, lineFill, fade, ...steps, ...nodes, ...icons].filter(
        Boolean,
      ) as HTMLElement[],
      { clearProps: "all" },
    );
  };
}

function whoWeServeIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-who-we-serve]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-wws-badge]");
  const title = section.querySelector<HTMLElement>("[data-wws-title]");
  const sub = section.querySelector<HTMLElement>("[data-wws-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-wws-card]", section);
  const bar = section.querySelector<HTMLElement>("[data-wws-bar]");
  const pattern = section.querySelector<HTMLElement>("[data-wws-pattern]");
  if (!title || !cards.length) return () => {};

  // Already on screen at load: leave it alone rather than flashing a hidden state.
  if (section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD) return () => {};

  const parts = [badge, title, sub].filter(Boolean) as HTMLElement[];

  gsap.set(parts, { autoAlpha: 0, y: HEADER_Y });
  gsap.set(cards, { autoAlpha: 0, y: 28 });
  gsap.set(bar, { autoAlpha: 0, y: 16 });

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  if (pattern) {
    tl.fromTo(pattern, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0);
  }
  tl.to(parts, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0.05)
    .to(cards, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09 }, 0.45)
    .to(bar, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.45");

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([...parts, ...cards, bar, pattern].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };
}

export function initMotionModule({ paused, skipHeroIntro }: MotionContext): Cleanup[] {
  return [
    platformHeroIntro(skipHeroIntro),
    overviewIntro(paused),
    capabilitiesIntro(paused),
    keyBenefitsIntro(paused),
    howItWorksStepsMotion(paused),
    whoWeServeIntro(paused),
  ];
}
