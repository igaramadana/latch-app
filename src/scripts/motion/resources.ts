import {
  gsap,
  SplitText,
  EASE,
  REVEAL_START,
  REVEAL_FOLD,
  type Cleanup,
  type MotionContext,
} from "./core";

function resourcesHeroIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-res-hero]");
  if (!section || paused) return () => {};

  const eyebrow = section.querySelector<HTMLElement>("[data-res-eyebrow]");
  const title = section.querySelector<HTMLElement>("[data-res-title]");
  const search = section.querySelector<HTMLElement>("[data-res-search]");
  if (!title) return () => {};

  let split: SplitText | null = null;
  let tl: gsap.core.Timeline | null = null;

  const run = () => {
    split = SplitText.create(title, { type: "lines", linesClass: "split-line" });

    tl = gsap.timeline({
      defaults: { ease: EASE, duration: 0.8 },
      onComplete: () => {
        split?.revert();
        split = null;
      },
    });

    tl.fromTo(eyebrow, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.08)
      .fromTo(
        split.lines,
        { yPercent: 110, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.95, stagger: 0.1, ease: "power4.out" },
        0.22,
      )
      .fromTo(
        search,
        { autoAlpha: 0, y: 18, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" },
        0.38,
      );
  };

  if (document.fonts.status === "loaded") run();
  else document.fonts.ready.then(run);

  return () => {
    tl?.kill();
    split?.revert();
    gsap.set([eyebrow, title, search].filter(Boolean) as HTMLElement[], { clearProps: "all" });
  };
}

function blogGridIntro(paused: boolean): () => void {
  const section = document.querySelector<HTMLElement>("[data-res-blog]");
  if (!section) return () => {};

  const tabs = gsap.utils.toArray<HTMLElement>("[data-blog-tab]", section);
  const cards = gsap.utils.toArray<HTMLElement>("[data-blog-card]", section);
  const pager = section.querySelector<HTMLElement>("[data-blog-pager]");

  if (paused || !cards.length) return () => {};

  // Only cards below the fold animate; anything already on screen at load
  // would flash from invisible to visible for no reason.
  const fold = window.innerHeight * 0.85;
  const hidden = cards.filter((card) => card.getBoundingClientRect().top > fold);

  let timeline: gsap.core.Timeline | null = null;
  let pagerTween: gsap.core.Tween | null = null;

  // immediateRender: false keeps every card painted until the trigger fires,
  // so a filter click can never land on an element stuck at opacity 0.
  timeline = gsap.timeline({
    scrollTrigger: { trigger: section, start: "top 80%", once: true },
    defaults: { ease: EASE, duration: 0.6 },
  });

  // immediateRender: false keeps every card painted until the trigger fires,
  // so a filter click can never land on an element stuck at opacity 0.
  timeline
    .fromTo(
      tabs,
      { autoAlpha: 0, y: -8 },
      { autoAlpha: 1, y: 0, stagger: 0.03, immediateRender: false },
      0,
    )
    .fromTo(
      hidden,
      { autoAlpha: 0, y: 28 },
      { autoAlpha: 1, y: 0, stagger: 0.06, immediateRender: false },
      0.08,
    );

  if (pager) {
    pagerTween = gsap.fromTo(
      pager,
      { autoAlpha: 0, y: 12 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: EASE,
        immediateRender: false,
        scrollTrigger: { trigger: pager, start: "top 92%", once: true },
      },
    );
  }

  return () => {
    timeline?.scrollTrigger?.kill();
    timeline?.kill();
    pagerTween?.scrollTrigger?.kill();
    pagerTween?.kill();
    gsap.set([...tabs, ...cards, pager].filter(Boolean) as HTMLElement[], { clearProps: "all" });
  };
}

function blogDetailIntro(paused: boolean, isNavigation = false): () => void {
  const article = document.querySelector<HTMLElement>("[data-blog-detail]");
  if (!article || paused) return () => {};

  const back = article.querySelector<HTMLElement>("[data-bd-back]");
  const metaTop = article.querySelector<HTMLElement>("[data-bd-meta-top]");
  const title = article.querySelector<HTMLElement>("[data-bd-title]");
  const excerpt = article.querySelector<HTMLElement>("[data-bd-excerpt]");
  const author = article.querySelector<HTMLElement>("[data-bd-author]");
  const blocks = gsap.utils.toArray<HTMLElement>("[data-bd-block]", article);
  const relatedSection = document.querySelector<HTMLElement>("[data-bd-related]");
  const relatedCards = relatedSection
    ? gsap.utils.toArray<HTMLElement>("[data-bd-related-card]", relatedSection)
    : [];

  // Calm entrance on hard load (RYUX RX-UI-11: 30-50ms stagger, <= 320ms, transform + opacity).
  // On ClientRouter navigation, the View Transition + .bd-hero-media CSS entrance carry
  // above-the-fold elements in cleanly without a double-fade flash.
  const headerParts = [back, metaTop, title, excerpt, author].filter(Boolean) as HTMLElement[];

  let headerTl: gsap.core.Timeline | null = null;
  if (!isNavigation && headerParts.length) {
    headerTl = gsap.timeline({ defaults: { ease: EASE, duration: 0.34 } });
    headerTl.fromTo(
      headerParts,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, stagger: 0.04, force3D: true },
      0.04,
    );
  }

  const blockTweens: gsap.core.Tween[] = [];
  blocks.forEach((block) => {
    const onScreen = block.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD;
    if (onScreen) return;
    gsap.set(block, { autoAlpha: 0, y: 24 });
    blockTweens.push(
      gsap.to(block, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: EASE,
        scrollTrigger: { trigger: block, start: REVEAL_START, once: true },
      }),
    );
  });

  let relatedTl: gsap.core.Timeline | null = null;
  if (relatedSection && relatedCards.length) {
    const onScreen = relatedSection.getBoundingClientRect().top <= window.innerHeight * REVEAL_FOLD;
    if (!onScreen) {
      gsap.set(relatedCards, { autoAlpha: 0, y: 26 });
      relatedTl = gsap.timeline({
        defaults: { ease: EASE, duration: 0.7 },
        scrollTrigger: { trigger: relatedSection, start: REVEAL_START, once: true },
      });
      relatedTl.to(relatedCards, { autoAlpha: 1, y: 0, stagger: 0.09 });
    }
  }

  return () => {
    headerTl?.kill();
    blockTweens.forEach((tw) => {
      tw.scrollTrigger?.kill();
      tw.kill();
    });
    relatedTl?.scrollTrigger?.kill();
    relatedTl?.kill();
    gsap.set([...headerParts, ...blocks, ...relatedCards], { clearProps: "all" });
  };
}

export function initMotionModule({
  paused,
  skipHeroIntro,
  isNavigation,
}: MotionContext): Cleanup[] {
  return [
    resourcesHeroIntro(skipHeroIntro),
    blogGridIntro(skipHeroIntro),
    blogDetailIntro(paused, isNavigation),
  ];
}
