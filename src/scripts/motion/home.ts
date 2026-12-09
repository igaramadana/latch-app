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

function heroIntro(paused: boolean): () => void {
  const heading = document.querySelector<HTMLElement>("[data-hero-title]");
  const sub = document.querySelector<HTMLElement>("[data-hero-sub]");
  if (!heading || !sub || paused) return () => {};

  const badge = document.querySelector<HTMLElement>("[data-hero-badge]");
  const ctas = gsap.utils.toArray<HTMLElement>("[data-hero-cta]");
  const art = document.querySelector<HTMLElement>("[data-hero-art]");
  const iso = art?.querySelector<HTMLElement>("img");
  const cards = gsap.utils.toArray<HTMLElement>("[data-hero-card]");
  const pattern = document.querySelector<HTMLElement>("[data-hero-pattern]");

  let split: SplitText | null = null;
  let tl: gsap.core.Timeline | null = null;
  let loops: gsap.core.Tween[] = [];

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
        { autoAlpha: 0, scale: 1.06 },
        { autoAlpha: 1, scale: 1, duration: 1.2, ease: "power2.out" },
        0,
      );
    }

    if (badge) {
      tl.fromTo(badge, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.1);
    }

    tl.fromTo(
      split.lines,
      { yPercent: 110, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.95, stagger: 0.1, ease: "power4.out" },
      0.24,
    );

    tl.fromTo(sub, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: HEADER_DURATION }, 0.4);

    if (ctas.length) {
      tl.fromTo(
        ctas,
        { autoAlpha: 0, y: 16, scale: 0.94 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.09, ease: "back.out(1.6)" },
        0.54,
      );
    }

    if (iso) {
      tl.fromTo(
        iso,
        { autoAlpha: 0, yPercent: 14, scale: 0.965 },
        { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1.25, ease: "power3.out" },
        0.7,
      );
    }

    if (cards.length) {
      tl.fromTo(
        cards,
        { autoAlpha: 0, y: -46, scale: 0.92, rotate: -2 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.9,
          stagger: { each: 0.14, from: "end" },
          ease: "power3.out",
        },
        1.05,
      );

      loops = cards.map((card, i) =>
        gsap.to(card, {
          y: i === 2 ? -10 : -7,
          duration: 2.6 + i * 0.55,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2 + i * 0.35,
        }),
      );
    }
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    tl?.kill();
    loops.forEach((l) => l.kill());
    split?.revert();
    gsap.set([heading, sub, badge, ctas, iso, cards, pattern].filter(Boolean), {
      clearProps: "all",
    });
  };
}

function howItWorksIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-howitworks]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-hiw-badge]");
  const title = section.querySelector<HTMLElement>("[data-hiw-title]");
  const sub = section.querySelector<HTMLElement>("[data-hiw-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-hiw-card]");
  if (!title || !cards.length) return () => {};

  const parts = [badge, title, sub].filter(Boolean) as HTMLElement[];

  const onScreen = section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD;
  if (onScreen) return () => {};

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

function whyItMattersIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-why]");
  if (!section || paused) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-why-badge]");
  const title = section.querySelector<HTMLElement>("[data-why-title]");
  const sub = section.querySelector<HTMLElement>("[data-why-sub]");
  const art = section.querySelector<HTMLElement>("[data-why-art]");
  const diagram = section.querySelector<HTMLElement>("[data-why-diagram]");
  const halftone = section.querySelector<HTMLElement>("[data-why-halftone]");
  const glow = section.querySelector<HTMLElement>("[data-why-glow]");
  if (!title || !art) return () => {};

  const copy = [badge, title, sub].filter(Boolean) as HTMLElement[];

  if (section.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD) {
    return () => {};
  }

  gsap.set(copy, { autoAlpha: 0, y: HEADER_Y });
  gsap.set(art, { autoAlpha: 0, y: 32 });
  if (diagram) gsap.set(diagram, { autoAlpha: 0, scale: 0.94 });
  if (halftone) gsap.set(halftone, { autoAlpha: 0 });
  if (glow) gsap.set(glow, { autoAlpha: 0, scale: 0.85 });

  const tl = gsap.timeline({
    defaults: { ease: EASE, duration: 0.8 },
    scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
  });

  tl.to(art, { autoAlpha: 1, y: 0, duration: 0.9 }, 0);

  if (halftone) tl.to(halftone, { autoAlpha: 1, duration: 1.1 }, 0.15);

  if (glow) tl.to(glow, { autoAlpha: 1, scale: 1, duration: 1.1 }, 0.2);

  if (diagram) {
    tl.to(diagram, { autoAlpha: 1, scale: 1, duration: 1, ease: "power3.out" }, 0.25);
  }

  tl.to(copy, { autoAlpha: 1, y: 0, duration: HEADER_DURATION, stagger: HEADER_STAGGER }, 0.2);

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([art, halftone, glow, diagram, ...copy].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };
}

function whyParallax(paused: boolean): () => void {
  const art = document.querySelector<HTMLElement>("[data-why-art]");
  if (!art || paused) return () => {};

  const layers = gsap.utils.toArray<HTMLElement>("[data-why-parallax]", art);
  if (!layers.length) return () => {};

  const tweens = layers.map((el) => {
    const depth = Number(el.dataset.depth ?? 0);
    return gsap.fromTo(
      el,
      { y: depth },
      {
        y: -depth,
        ease: "none",
        scrollTrigger: {
          trigger: art,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });

  return () => {
    tweens.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
    gsap.set(layers, { clearProps: "y" });
  };
}

function useCasesMotion(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-use-cases]");
  if (!section) return () => {};

  const badge =
    section.querySelector<HTMLElement>("[data-use-cases-badge]") ??
    section.querySelector<HTMLElement>("header p");
  const title = section.querySelector<HTMLElement>("[data-use-cases-title]");
  const sub =
    section.querySelector<HTMLElement>("[data-use-cases-sub]") ??
    section.querySelector<HTMLElement>("header p:last-child");
  const items = gsap.utils.toArray<HTMLElement>("[data-use-cases-item]", section);
  const icons = gsap.utils.toArray<SVGElement>("[data-uc-icon]", section);
  const art = section.querySelector<HTMLElement>("[data-use-cases-art]");
  const photo = section.querySelector<HTMLElement>("[data-uc-photo]");
  const flow = section.querySelector<HTMLElement>("[data-uc-parallax]");
  const triggers = gsap.utils.toArray<HTMLButtonElement>("[data-use-cases-trigger]", section);
  const panels = gsap.utils.toArray<HTMLElement>("[data-use-cases-panel]", section);
  const progressBars = gsap.utils.toArray<HTMLElement>("[data-use-cases-progress]", section);

  const AUTO_ADVANCE_SECONDS = 5;

  const cleanups: Array<() => void> = [];
  let split: SplitText | null = null;
  let intro: gsap.core.Timeline | null = null;
  let loop: gsap.core.Tween | null = null;
  let activeIndex = 0;
  let inView = false;
  let progressTween: gsap.core.Tween | null = null;

  const setPanel = (panel: HTMLElement, open: boolean, immediate: boolean) => {
    const height = panel.scrollHeight;
    gsap.killTweensOf(panel);
    if (immediate || paused) {
      gsap.set(panel, { height: open ? height : 0 });
      return;
    }
    gsap.to(panel, {
      height: open ? height : 0,
      duration: open ? 0.55 : 0.32,
      ease: open ? EASE : "power2.inOut",
    });
  };

  const photoLayers = photo ? gsap.utils.toArray<HTMLImageElement>("[data-uc-layer]", photo) : [];
  const flowLayers = flow ? gsap.utils.toArray<HTMLImageElement>("[data-uc-layer]", flow) : [];

  let frontLayer = 0;
  let artTimeline: gsap.core.Timeline | null = null;

  const setArt = (index: number) => {
    const data = triggers[index]?.dataset;
    const incomingPhoto = photoLayers[frontLayer ^ 1];
    const incomingFlow = flowLayers[frontLayer ^ 1];
    if (!data || !incomingPhoto || !incomingFlow) return;

    const outgoingPhoto = photoLayers[frontLayer];
    const outgoingFlow = flowLayers[frontLayer];
    frontLayer ^= 1;

    incomingPhoto.src = data.ucPhotoSrc ?? "";
    incomingPhoto.alt = data.ucPhotoAlt ?? "";
    incomingPhoto.width = Number(data.ucPhotoWidth);
    incomingPhoto.height = Number(data.ucPhotoHeight);

    incomingFlow.src = data.ucFlowSrc ?? "";
    incomingFlow.width = Number(data.ucFlowWidth);
    incomingFlow.height = Number(data.ucFlowHeight);

    if (flow) {
      flow.style.left = data.ucFlowLeft ?? "";
      flow.style.top = data.ucFlowTop ?? "";
      flow.style.width = data.ucFlowWidthCss ?? "";
    }

    const reveal = () => {
      artTimeline?.kill();
      gsap.killTweensOf(photoLayers);
      gsap.killTweensOf(flowLayers);

      if (paused) {
        gsap.set([outgoingPhoto, outgoingFlow], { autoAlpha: 0, scale: 1, y: 0 });
        gsap.set([incomingPhoto, incomingFlow], { autoAlpha: 1, scale: 1, y: 0 });
        return;
      }

      artTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      artTimeline
        .to([outgoingPhoto, outgoingFlow], { autoAlpha: 0, duration: 0.3, ease: "power2.inOut" }, 0)
        .fromTo(
          incomingPhoto,
          { autoAlpha: 0, scale: 1.02 },
          { autoAlpha: 1, scale: 1, duration: 0.6 },
          0.06,
        )
        .fromTo(
          incomingFlow,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          0.14,
        );
    };

    if (incomingPhoto.decode) incomingPhoto.decode().then(reveal, reveal);
    else reveal();
  };

  cleanups.push(() => artTimeline?.kill());

  const syncProgressPlayback = () => {
    if (!progressTween) return;
    if (inView && !document.hidden) progressTween.play();
    else progressTween.pause();
  };

  const startProgress = (index: number) => {
    progressTween?.kill();
    progressTween = null;

    if (!progressBars.length) return;
    gsap.set(progressBars, { scaleX: 0 });

    if (paused || triggers.length < 2) return;
    const bar = progressBars[index];
    if (!bar) return;

    progressTween = gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTO_ADVANCE_SECONDS,
        ease: "none",
        paused: !inView || document.hidden,
        onComplete: () => {
          openPanel((index + 1) % triggers.length);
        },
      },
    );
  };

  cleanups.push(() => {
    progressTween?.kill();
    progressTween = null;
    if (progressBars.length) gsap.set(progressBars, { clearProps: "transform" });
  });

  const openPanel = (index: number) => {
    if (index !== activeIndex) {
      activeIndex = index;
      setArt(index);
      triggers.forEach((trigger, i) => {
        const isOpen = i === index;
        trigger.setAttribute("aria-expanded", String(isOpen));
        if (panels[i]) setPanel(panels[i], isOpen, false);
      });
    }
    startProgress(index);
  };

  // Warm the art for the panels that are not open yet, so switching is instant.
  // Deferred: fetching these at init competes with the hero image for bandwidth.
  let warmed = false;
  const warmArt = () => {
    if (warmed) return;
    warmed = true;
    triggers.slice(1).forEach((trigger) => {
      for (const src of [trigger.dataset.ucPhotoSrc, trigger.dataset.ucFlowSrc]) {
        if (!src) continue;
        const preload = new Image();
        preload.src = src;
      }
    });
  };

  const list = triggers[0]?.closest("ul") ?? null;
  if (list) {
    list.addEventListener("pointerenter", warmArt);
    list.addEventListener("focusin", warmArt);
    cleanups.push(() => {
      list.removeEventListener("pointerenter", warmArt);
      list.removeEventListener("focusin", warmArt);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        warmArt();
        observer.disconnect();
      },
      { rootMargin: "400px" },
    );
    observer.observe(section);
    cleanups.push(() => observer.disconnect());
  }

  triggers.forEach((trigger, index) => {
    if (panels[index]) setPanel(panels[index], index === 0, true);

    const onClick = () => openPanel(index);
    trigger.addEventListener("click", onClick);
    cleanups.push(() => trigger.removeEventListener("click", onClick));
  });

  const onResize = () => {
    triggers.forEach((trigger, i) => {
      if (trigger.getAttribute("aria-expanded") === "true" && panels[i]) {
        setPanel(panels[i], true, true);
      }
    });
  };
  window.addEventListener("resize", onResize);
  cleanups.push(() => window.removeEventListener("resize", onResize));

  if (paused) return () => cleanups.forEach((fn) => fn());

  if (progressBars.length && triggers.length > 1) {
    if ("IntersectionObserver" in window) {
      const progressObserver = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          syncProgressPlayback();
        },
        { threshold: 0.2 },
      );
      progressObserver.observe(section);
      cleanups.push(() => progressObserver.disconnect());
    } else {
      inView = true;
    }

    const onVisibilityChange = () => syncProgressPlayback();
    document.addEventListener("visibilitychange", onVisibilityChange);
    cleanups.push(() => document.removeEventListener("visibilitychange", onVisibilityChange));

    startProgress(activeIndex);
  }

  if (art && flow) {
    const flowTo = {
      x: gsap.quickTo(flow, "x", { duration: 0.8, ease: "power3" }),
      y: gsap.quickTo(flow, "y", { duration: 0.8, ease: "power3" }),
    };
    const photoTo = photo
      ? {
          x: gsap.quickTo(photo, "x", { duration: 1, ease: "power3" }),
          y: gsap.quickTo(photo, "y", { duration: 1, ease: "power3" }),
        }
      : null;

    const onMove = (e: PointerEvent) => {
      const r = art.getBoundingClientRect();
      const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      flowTo.x(-px * 14);
      flowTo.y(-py * 10);
      photoTo?.x(-px * 5);
      photoTo?.y(-py * 4);
    };
    const onLeave = () => {
      flowTo.x(0);
      flowTo.y(0);
      photoTo?.x(0);
      photoTo?.y(0);
    };

    art.addEventListener("pointermove", onMove);
    art.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      art.removeEventListener("pointermove", onMove);
      art.removeEventListener("pointerleave", onLeave);
      gsap.set([flow, photo].filter(Boolean) as HTMLElement[], {
        clearProps: "x,y",
      });
    });
  }

  const belowFold = section.getBoundingClientRect().top > window.innerHeight * REVEAL_FOLD;
  if (!belowFold) return () => cleanups.forEach((fn) => fn());

  const run = () => {
    if (title) {
      split = SplitText.create(title, { type: "lines", linesClass: "split-line" });
    }

    gsap.set(badge, { autoAlpha: 0, y: HEADER_Y });
    gsap.set(split ? split.lines : title, { autoAlpha: 0, yPercent: 110 });
    if (sub) gsap.set(sub, { autoAlpha: 0, y: HEADER_Y });
    gsap.set(icons, { autoAlpha: 0, scale: 0.5, rotate: -18 });
    gsap.set(art, { autoAlpha: 0, y: 36 });
    gsap.set(flow, { autoAlpha: 0, y: 18 });

    intro = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    intro
      .to(badge, { autoAlpha: 1, y: 0, duration: HEADER_DURATION }, 0)
      .to(
        split ? split.lines : title,
        { autoAlpha: 1, yPercent: 0, duration: 0.85, stagger: 0.08, ease: "power4.out" },
        HEADER_STAGGER,
      )
      .to(sub, { autoAlpha: 1, y: 0, duration: HEADER_DURATION }, HEADER_STAGGER * 2)
      .to(art, { autoAlpha: 1, y: 0, duration: 1 }, 0.32)
      .to(flow, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.54)
      .to(
        icons,
        {
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: "back.out(2)",
        },
        0.42,
      )
      .to(items, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09 }, 0.44);

    if (flow) {
      loop = gsap.to(flow, {
        y: "-=8",
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.6,
      });
    }
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    intro?.scrollTrigger?.kill();
    intro?.kill();
    loop?.kill();
    split?.revert();
    gsap.set([badge, sub, art, flow, ...items, ...icons].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
    cleanups.forEach((fn) => fn());
  };
}

function securityImpactMotion(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-impact]");
  if (!section) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-impact-badge]");
  const title = section.querySelector<HTMLElement>("[data-impact-title]");
  const sub = section.querySelector<HTMLElement>("[data-impact-sub]");
  const art = section.querySelector<HTMLElement>("[data-impact-art]");
  const composition = section.querySelector<HTMLElement>("[data-impact-composition]");
  const compositionWrap = section.querySelector<HTMLElement>("[data-impact-composition-wrap]");
  const pattern = section.querySelector<HTMLElement>("[data-impact-pattern]");
  const stats = gsap.utils.toArray<HTMLElement>("[data-impact-stat]", section);
  const values = gsap.utils.toArray<HTMLElement>("[data-impact-value]", section);

  const cleanups: Array<() => void> = [];
  let intro: gsap.core.Timeline | null = null;
  let split: SplitText | null = null;

  const parallaxLayers: Array<{ el: HTMLElement | null; depth: number }> = [
    { el: pattern, depth: 26 },
    { el: compositionWrap, depth: 14 },
  ];

  const scrubTweens = parallaxLayers
    .filter((layer): layer is { el: HTMLElement; depth: number } => Boolean(layer.el))
    .map(({ el, depth }) =>
      gsap.fromTo(
        el,
        { y: depth },
        {
          y: -depth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      ),
    );

  const killScrub = () => {
    scrubTweens.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
    gsap.set(parallaxLayers.map((layer) => layer.el).filter(Boolean) as HTMLElement[], {
      clearProps: "y",
    });
  };

  if (paused) return killScrub;

  const belowFold = section.getBoundingClientRect().top > window.innerHeight * REVEAL_FOLD;
  if (!belowFold) return killScrub;

  const run = () => {
    if (title) {
      split = SplitText.create(title, { type: "lines", linesClass: "split-line" });
    }

    gsap.set(badge, { autoAlpha: 0, y: HEADER_Y });
    gsap.set(split ? split.lines : title, { autoAlpha: 0, yPercent: 110 });
    if (sub) gsap.set(sub, { autoAlpha: 0, y: HEADER_Y });
    gsap.set(art, { autoAlpha: 0, y: 32 });
    if (composition) gsap.set(composition, { autoAlpha: 0, scale: 0.96 });
    gsap.set(stats, { autoAlpha: 0, x: 28 });

    const counters = values.map((el) => {
      const to = Number(el.dataset.countTo ?? 0);
      const prefix = el.dataset.countPrefix ?? "";
      const suffix = el.dataset.countSuffix ?? "";
      const decimals = Number(el.dataset.countDecimals ?? 0);
      const state = { value: 0 };

      return gsap.to(state, {
        value: to,
        duration: 1.4,
        ease: "power2.out",
        paused: true,
        onUpdate: () => {
          el.textContent = `${prefix}${state.value.toFixed(decimals)}${suffix}`;
        },
      });
    });

    intro = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    intro
      .to(badge, { autoAlpha: 1, y: 0, duration: HEADER_DURATION }, 0)
      .to(
        split ? split.lines : title,
        { autoAlpha: 1, yPercent: 0, duration: 0.85, stagger: 0.08, ease: "power4.out" },
        HEADER_STAGGER,
      )
      .to(sub, { autoAlpha: 1, y: 0, duration: HEADER_DURATION }, HEADER_STAGGER * 2)
      .to(art, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.42)
      .to(composition, { autoAlpha: 1, scale: 1, duration: 1, ease: "power3.out" }, 0.55)
      .to(stats, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.12 }, 0.52)
      .add(() => counters.forEach((tween) => tween.play()), 0.65);

    cleanups.push(() => counters.forEach((tween) => tween.kill()));
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    intro?.scrollTrigger?.kill();
    intro?.kill();
    killScrub();
    split?.revert();
    gsap.set([badge, sub, art, composition, ...stats].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
    values.forEach((el) => {
      el.textContent = el.dataset.countPrefix
        ? `${el.dataset.countPrefix}${Number(el.dataset.countTo).toFixed(Number(el.dataset.countDecimals ?? 0))}${el.dataset.countSuffix ?? ""}`
        : `${Number(el.dataset.countTo).toFixed(Number(el.dataset.countDecimals ?? 0))}${el.dataset.countSuffix ?? ""}`;
    });
    cleanups.forEach((fn) => fn());
  };
}

function featuresMotion(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-features]");
  if (!section) return () => {};

  const badge = section.querySelector<HTMLElement>("[data-features-badge]");
  const title = section.querySelector<HTMLElement>("[data-features-title]");
  const sub = section.querySelector<HTMLElement>("[data-features-sub]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-feature-card]", section);
  const arts = gsap.utils.toArray<HTMLElement>("[data-feature-art]", section);

  let split: SplitText | null = null;
  let intro: gsap.core.Timeline | null = null;

  if (paused) return () => {};

  const belowFold = section.getBoundingClientRect().top > window.innerHeight * REVEAL_FOLD;
  if (!belowFold) return () => {};

  const run = () => {
    if (title) split = SplitText.create(title, { type: "lines", linesClass: "split-line" });

    gsap.set(badge, { autoAlpha: 0, y: HEADER_Y });
    gsap.set(split ? split.lines : title, { autoAlpha: 0, yPercent: 110 });
    gsap.set(sub, { autoAlpha: 0, y: HEADER_Y });
    gsap.set(cards, { autoAlpha: 0, y: 28 });
    gsap.set(arts, { autoAlpha: 0, scale: 0.96, transformOrigin: "50% 0%" });

    intro = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      scrollTrigger: { trigger: section, start: REVEAL_START, once: true },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    intro
      .to(badge, { autoAlpha: 1, y: 0, duration: HEADER_DURATION }, 0)
      .to(
        split ? split.lines : title,
        { autoAlpha: 1, yPercent: 0, duration: 0.85, stagger: 0.08, ease: "power4.out" },
        HEADER_STAGGER,
      )
      .to(sub, { autoAlpha: 1, y: 0, duration: HEADER_DURATION }, HEADER_STAGGER * 2)
      .to(cards, { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.09 }, 0.42)
      .to(arts, { autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.09 }, 0.5);
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    intro?.scrollTrigger?.kill();
    intro?.kill();
    split?.revert();
    gsap.set([badge, sub, title, ...cards, ...arts].filter(Boolean) as HTMLElement[], {
      clearProps: "all",
    });
  };
}

export function initMotionModule({ paused, skipHeroIntro }: MotionContext): Cleanup[] {
  return [
    heroIntro(skipHeroIntro),
    howItWorksIntro(paused),
    whyItMattersIntro(paused),
    whyParallax(paused),
    useCasesMotion(paused),
    securityImpactMotion(paused),
    featuresMotion(paused),
  ];
}
