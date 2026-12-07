import { useEffect, useRef } from "react";
import { HERO_COPY } from "~/features/landing/copy";
import { Button } from "~/components/ui";
import {
  HeroSkyLayer,
  HeroStage,
  InkFolkPill,
  PaperYouPill,
  TomatoFolkPill,
} from "~/components/art/Hero";
import {
  buildCatmullRomSamples,
  computeHeroWaypoints,
} from "~/components/art/planeSpline";
import { useInView } from "~/components/motion/useInView";
import { useReducedMotion } from "~/components/motion/useReducedMotion";
import { scrollToSection } from "~/components/motion/scrollToSection";

const LOOP_MS = 19400;
const t = (sec: number) => sec / 19.4;

export function Hero() {
  const { ref: heroRef, inView } = useInView<HTMLElement>({ threshold: 0.05 });
  const reducedMotion = useReducedMotion();

  // Layout measurement refs
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const ctasRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tabRef = useRef<HTMLAnchorElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);

  // Pill refs
  const pillYouRef = useRef<HTMLSpanElement | null>(null);
  const pillYouBulbRef = useRef<SVGPathElement | null>(null);
  const pillARef0 = useRef<HTMLImageElement | null>(null);
  const pillARef1 = useRef<HTMLImageElement | null>(null);
  const pillARef2 = useRef<HTMLImageElement | null>(null);
  const pillCRef0 = useRef<HTMLImageElement | null>(null);
  const pillCRef1 = useRef<HTMLImageElement | null>(null);

  // Stage character refs
  const meeraRoot = useRef<HTMLDivElement | null>(null);
  const meeraRestArm = useRef<SVGGElement | null>(null);
  const meeraWaveArm = useRef<SVGGElement | null>(null);

  const riyaRoot = useRef<HTMLDivElement | null>(null);
  const riyaRestArm = useRef<SVGGElement | null>(null);
  const riyaWaveArm = useRef<SVGGElement | null>(null);

  const farhanRoot = useRef<HTMLDivElement | null>(null);
  const farhanLeftLeg = useRef<SVGGElement | null>(null);
  const farhanRightLeg = useRef<SVGGElement | null>(null);
  const farhanRestArm = useRef<SVGGElement | null>(null);
  const farhanExtArm = useRef<SVGGElement | null>(null);
  const farhanBulb = useRef<SVGPathElement | null>(null);

  const youRoot = useRef<HTMLDivElement | null>(null);
  const youLeftLeg = useRef<SVGGElement | null>(null);
  const youRightLeg = useRef<SVGGElement | null>(null);
  const youRestArm = useRef<SVGGElement | null>(null);
  const youExtArm = useRef<SVGGElement | null>(null);
  const youBulb = useRef<SVGPathElement | null>(null);

  const animsRef = useRef<Animation[]>([]);
  const planeAnimRef = useRef<Animation | null>(null);

  // Pause/resume WAAPI animations when hero leaves/enters viewport
  useEffect(() => {
    for (const anim of animsRef.current) {
      if (inView) anim.play();
      else anim.pause();
    }
    if (planeAnimRef.current) {
      if (inView) planeAnimRef.current.play();
      else planeAnimRef.current.pause();
    }
  }, [inView]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const cancelAll = () => {
      for (const a of animsRef.current) a.cancel();
      animsRef.current = [];
      planeAnimRef.current?.cancel();
      planeAnimRef.current = null;
    };

    const getWalkPx = () => {
      if (!farhanRoot.current || !youRoot.current) return 32;
      const fRect = farhanRoot.current.getBoundingClientRect();
      const yRect = youRoot.current.getBoundingClientRect();
      const gap = yRect.left - fRect.right;
      // Bring Farhan and You together so their extended arms meet cleanly
      return Math.max(12, Math.min(67, (gap + fRect.width * 0.35) * 0.5));
    };

    // Reduced motion: show finished handshake state, no plane, no loop
    if (reducedMotion) {
      cancelAll();
      const walkPx = getWalkPx();
      if (farhanRoot.current) {
        farhanRoot.current.style.transform = `translateX(${walkPx}px)`;
      }
      if (youRoot.current) {
        youRoot.current.style.transform = `translateX(${-walkPx}px)`;
      }
      if (farhanRestArm.current) farhanRestArm.current.style.opacity = "0";
      if (farhanExtArm.current) farhanExtArm.current.style.opacity = "1";
      if (youRestArm.current) youRestArm.current.style.opacity = "0";
      if (youExtArm.current) youExtArm.current.style.opacity = "1";
      if (farhanBulb.current) farhanBulb.current.style.opacity = "1";
      if (youBulb.current) youBulb.current.style.opacity = "1";
      if (pillYouBulbRef.current) pillYouBulbRef.current.style.opacity = "1";
      if (planeRef.current) planeRef.current.style.opacity = "0";
      return;
    }

    const startPlaneAnimation = (preserveTimeMs?: number) => {
      planeAnimRef.current?.cancel();
      planeAnimRef.current = null;

      if (
        !heroRef.current ||
        !headlineRef.current ||
        !ctasRef.current ||
        !stageRef.current ||
        !youRoot.current ||
        !farhanRoot.current ||
        !tabRef.current ||
        !planeRef.current
      ) {
        return;
      }

      const samples = buildCatmullRomSamples(
        computeHeroWaypoints({
          hero: heroRef.current.getBoundingClientRect(),
          headline: headlineRef.current.getBoundingClientRect(),
          ctas: ctasRef.current.getBoundingClientRect(),
          stage: stageRef.current.getBoundingClientRect(),
          you: youRoot.current.getBoundingClientRect(),
          farhan: farhanRoot.current.getBoundingClientRect(),
          tab: tabRef.current.getBoundingClientRect(),
        }),
        140,
      );

      if (samples.length === 0) return;

      const first = samples[0];
      const last = samples[samples.length - 1];
      const frames: Keyframe[] = [
        {
          offset: 0,
          transform: `translate3d(${first.x}px, ${first.y}px, 0) rotate(${first.angle}deg) scale(0.75)`,
          opacity: 0,
        },
        {
          offset: t(3.85),
          transform: `translate3d(${first.x}px, ${first.y}px, 0) rotate(${first.angle}deg) scale(0.85)`,
          opacity: 0,
        },
        {
          offset: t(3.95),
          transform: `translate3d(${first.x}px, ${first.y}px, 0) rotate(${first.angle}deg) scale(1)`,
          opacity: 1,
        },
      ];

      const startOffset = t(3.95);
      const endOffset = t(12.68);
      for (let i = 1; i < samples.length - 1; i++) {
        const s = samples[i];
        const frac = i / (samples.length - 1);
        frames.push({
          offset: startOffset + frac * (endOffset - startOffset),
          transform: `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.angle}deg) scale(1)`,
          opacity: 1,
        });
      }

      frames.push(
        {
          offset: t(12.7),
          transform: `translate3d(${last.x}px, ${last.y}px, 0) rotate(${last.angle}deg) scale(0.9)`,
          opacity: 1,
        },
        {
          offset: t(12.76),
          transform: `translate3d(${last.x}px, ${last.y}px, 0) rotate(${last.angle}deg) scale(0.6)`,
          opacity: 0,
        },
        {
          offset: 1,
          transform: `translate3d(${last.x}px, ${last.y}px, 0) rotate(${last.angle}deg) scale(0.6)`,
          opacity: 0,
        },
      );

      const anim = planeRef.current.animate(frames, {
        duration: LOOP_MS,
        iterations: Infinity,
      });

      if (preserveTimeMs !== undefined) {
        anim.currentTime = preserveTimeMs;
      }
      if (!inView) anim.pause();
      planeAnimRef.current = anim;
    };

    const startAllAnimations = () => {
      cancelAll();
      const anims: Animation[] = [];
      const add = (el: Element | null, keyframes: Keyframe[]) => {
        if (!el) return;
        const a = el.animate(keyframes, {
          duration: LOOP_MS,
          iterations: Infinity,
        });
        if (!inView) a.pause();
        anims.push(a);
      };

      const arrivalEasing = "cubic-bezier(0, 0, 0.58, 1)";
      const sinkFrames: Keyframe[] = [
        { offset: t(18.8), transform: "translateY(0)", opacity: 1 },
        { offset: t(19.35), transform: "translateY(115%)", opacity: 0 },
        { offset: 1, transform: "translateY(115%)", opacity: 0 },
      ];

      // 0.0-2.0: Pill characters rise (800ms each)
      const pillRise = (el: Element | null, startSec: number) => {
        add(el, [
          { offset: 0, transform: "translateY(115%)", opacity: 0 },
          {
            offset: t(startSec),
            transform: "translateY(115%)",
            opacity: 0,
            easing: arrivalEasing,
          },
          {
            offset: t(startSec + 0.8),
            transform: "translateY(0)",
            opacity: 1,
          },
          ...sinkFrames,
        ]);
      };

      pillRise(pillYouRef.current, 0.0);
      add(pillYouBulbRef.current, [
        { offset: 0, opacity: 0 },
        { offset: t(0.78), opacity: 0 },
        { offset: t(0.92), opacity: 1 },
        { offset: t(18.8), opacity: 1 },
        { offset: t(19.3), opacity: 0 },
        { offset: 1, opacity: 0 },
      ]);

      pillRise(pillARef0.current, 1.0);
      pillRise(pillARef1.current, 1.22);
      pillRise(pillARef2.current, 1.44);
      pillRise(pillCRef0.current, 1.66);
      pillRise(pillCRef1.current, 1.88);

      // 1.4-2.2: Tomato scroll tab rises
      add(tabRef.current, [
        { offset: 0, transform: "translateY(105%)", opacity: 0 },
        {
          offset: t(1.4),
          transform: "translateY(105%)",
          opacity: 0,
          easing: arrivalEasing,
        },
        { offset: t(2.2), transform: "translateY(0)", opacity: 1 },
        { offset: t(18.8), transform: "translateY(0)", opacity: 1 },
        { offset: t(19.35), transform: "translateY(105%)", opacity: 0 },
        { offset: 1, transform: "translateY(105%)", opacity: 0 },
      ]);

      // 1.9-2.9: Stage characters rise (staggered ~220ms)
      const stageRise = (
        el: Element | null,
        startSec: number,
        walkTargetPx = 0,
      ) => {
        add(el, [
          { offset: 0, transform: "translate3d(0, 36px, 0)", opacity: 0 },
          {
            offset: t(startSec),
            transform: "translate3d(0, 36px, 0)",
            opacity: 0,
            easing: arrivalEasing,
          },
          {
            offset: t(startSec + 0.6),
            transform: "translate3d(0, 0, 0)",
            opacity: 1,
          },
          {
            offset: t(13.3),
            transform: "translate3d(0, 0, 0)",
            opacity: 1,
            easing: "ease-in-out",
          },
          {
            offset: t(15.1),
            transform: `translate3d(${walkTargetPx}px, 0, 0)`,
            opacity: 1,
          },
          {
            offset: t(18.8),
            transform: `translate3d(${walkTargetPx}px, 0, 0)`,
            opacity: 1,
          },
          {
            offset: t(19.35),
            transform: `translate3d(${walkTargetPx}px, 36px, 0)`,
            opacity: 0,
          },
          {
            offset: 1,
            transform: `translate3d(${walkTargetPx}px, 36px, 0)`,
            opacity: 0,
          },
        ]);
      };

      const walkPx = getWalkPx();
      stageRise(meeraRoot.current, 1.9, 0);
      stageRise(riyaRoot.current, 2.12, 0);
      stageRise(farhanRoot.current, 2.34, walkPx);
      stageRise(youRoot.current, 2.56, -walkPx);

      // 3.2-3.9: You's bulb lights & raises arm to release plane; stays raised for handshake
      add(youBulb.current, [
        { offset: 0, opacity: 0 },
        { offset: t(3.2), opacity: 0 },
        { offset: t(3.45), opacity: 1 },
        { offset: t(18.8), opacity: 1 },
        { offset: t(19.3), opacity: 0 },
        { offset: 1, opacity: 0 },
      ]);

      add(youRestArm.current, [
        { offset: 0, opacity: 1 },
        { offset: t(3.25), opacity: 1 },
        { offset: t(3.4), opacity: 0 },
        { offset: 1, opacity: 0 },
      ]);

      add(youExtArm.current, [
        { offset: 0, opacity: 0, transform: "rotate(0deg)" },
        { offset: t(3.25), opacity: 0, transform: "rotate(-10deg)" },
        { offset: t(3.45), opacity: 1, transform: "rotate(-12deg)" },
        { offset: t(4.2), opacity: 1, transform: "rotate(0deg)" },
        { offset: t(15.3), opacity: 1, transform: "rotate(0deg)" },
        { offset: t(15.65), opacity: 1, transform: "rotate(8deg)" },
        { offset: t(16.0), opacity: 1, transform: "rotate(-6deg)" },
        { offset: t(16.35), opacity: 1, transform: "rotate(8deg)" },
        { offset: t(16.7), opacity: 1, transform: "rotate(-6deg)" },
        { offset: t(16.85), opacity: 1, transform: "rotate(0deg)" },
        { offset: 1, opacity: 1, transform: "rotate(0deg)" },
      ]);

      // 4.5-11.0: Meera and Riya wave (200ms moves, two small wave cycles)
      const addWave = (
        restEl: Element | null,
        waveEl: Element | null,
        startSec: number,
      ) => {
        add(restEl, [
          { offset: 0, opacity: 1 },
          { offset: t(startSec), opacity: 1 },
          { offset: t(startSec + 0.12), opacity: 0 },
          { offset: t(startSec + 1.05), opacity: 0 },
          { offset: t(startSec + 1.2), opacity: 1 },
          { offset: 1, opacity: 1 },
        ]);
        add(waveEl, [
          { offset: 0, opacity: 0, transform: "rotate(0deg)" },
          { offset: t(startSec), opacity: 0, transform: "rotate(0deg)" },
          { offset: t(startSec + 0.12), opacity: 1, transform: "rotate(0deg)" },
          { offset: t(startSec + 0.32), opacity: 1, transform: "rotate(-16deg)" },
          { offset: t(startSec + 0.52), opacity: 1, transform: "rotate(6deg)" },
          { offset: t(startSec + 0.72), opacity: 1, transform: "rotate(-16deg)" },
          { offset: t(startSec + 0.92), opacity: 1, transform: "rotate(4deg)" },
          { offset: t(startSec + 1.05), opacity: 1, transform: "rotate(0deg)" },
          { offset: t(startSec + 1.2), opacity: 0, transform: "rotate(0deg)" },
          { offset: 1, opacity: 0, transform: "rotate(0deg)" },
        ]);
      };

      addWave(meeraRestArm.current, meeraWaveArm.current, 5.8);
      addWave(riyaRestArm.current, riyaWaveArm.current, 8.2);

      // 12.1-12.75: Farhan notices, bulb lights at 12.75, raises hand
      add(farhanBulb.current, [
        { offset: 0, opacity: 0 },
        { offset: t(12.65), opacity: 0 },
        { offset: t(12.8), opacity: 1 },
        { offset: t(18.8), opacity: 1 },
        { offset: t(19.3), opacity: 0 },
        { offset: 1, opacity: 0 },
      ]);

      add(farhanRestArm.current, [
        { offset: 0, opacity: 1 },
        { offset: t(12.1), opacity: 1 },
        { offset: t(12.3), opacity: 0 },
        { offset: 1, opacity: 0 },
      ]);

      add(farhanExtArm.current, [
        { offset: 0, opacity: 0, transform: "rotate(0deg)" },
        { offset: t(12.1), opacity: 0, transform: "rotate(-8deg)" },
        { offset: t(12.45), opacity: 1, transform: "rotate(-4deg)" },
        { offset: t(15.3), opacity: 1, transform: "rotate(0deg)" },
        { offset: t(15.65), opacity: 1, transform: "rotate(-8deg)" },
        { offset: t(16.0), opacity: 1, transform: "rotate(6deg)" },
        { offset: t(16.35), opacity: 1, transform: "rotate(-8deg)" },
        { offset: t(16.7), opacity: 1, transform: "rotate(6deg)" },
        { offset: t(16.85), opacity: 1, transform: "rotate(0deg)" },
        { offset: 1, opacity: 1, transform: "rotate(0deg)" },
      ]);

      // 13.3-15.1: Walking legs swing alternately ±18deg every 0.55s
      const addWalkLegs = (
        leftEl: Element | null,
        rightEl: Element | null,
      ) => {
        const legSwing = (sign: number): Keyframe[] => [
          { offset: 0, transform: "rotate(0deg)" },
          { offset: t(13.3), transform: "rotate(0deg)" },
          { offset: t(13.58), transform: `rotate(${18 * sign}deg)` },
          { offset: t(14.13), transform: `rotate(${-18 * sign}deg)` },
          { offset: t(14.68), transform: `rotate(${18 * sign}deg)` },
          { offset: t(15.1), transform: "rotate(0deg)" },
          { offset: 1, transform: "rotate(0deg)" },
        ];
        add(leftEl, legSwing(1));
        add(rightEl, legSwing(-1));
      };

      addWalkLegs(farhanLeftLeg.current, farhanRightLeg.current);
      addWalkLegs(youLeftLeg.current, youRightLeg.current);

      animsRef.current = anims;
      startPlaneAnimation();
    };

    startAllAnimations();

    // Recompute plane spline & walk distance on resize (debounced) and font load
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleRecompute = () => {
      const currentMs =
        typeof animsRef.current[0]?.currentTime === "number"
          ? (animsRef.current[0].currentTime as number) % LOOP_MS
          : undefined;
      startPlaneAnimation(currentMs);
    };

    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(handleRecompute, 150);
    };

    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => {
      handleRecompute();
    });

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      cancelAll();
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative lg:min-h-[100svh] flex flex-col lg:justify-between pt-20 sm:pt-24 bg-white overflow-hidden"
    >
      {/* Layer 2: Full-hero Sky SVG with paper plane (pointer-events: none) */}
      <HeroSkyLayer planeRef={planeRef} />

      {/* Layer 3: Headline and CTAs above the sky layer so plane passes behind text */}
      <div className="relative z-20 mx-auto w-full max-w-[1200px] px-4 sm:px-8 flex flex-col items-center text-center lg:my-auto">
        <h1 ref={headlineRef} className="hero-headline text-ink">
          <span className="block whitespace-nowrap">
            {HERO_COPY.line1}
            <TomatoFolkPill charRefs={[pillARef0, pillARef1, pillARef2]} />
          </span>{" "}
          <span className="block whitespace-nowrap mt-[0.14em]">
            {HERO_COPY.line2}
            <PaperYouPill youRef={pillYouRef} bulbRef={pillYouBulbRef} />
          </span>{" "}
          <span className="block whitespace-nowrap mt-[0.14em]">
            {HERO_COPY.line3Start}
            <InkFolkPill charRefs={[pillCRef0, pillCRef1]} />
            {HERO_COPY.line3End}
          </span>
        </h1>

        <div
          ref={ctasRef}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToSection("pull-up-a-chair", 900)}
          >
            {HERO_COPY.primaryCta}
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => scrollToSection("how-it-works", 900)}
          >
            {HERO_COPY.secondaryCta}
          </Button>
        </div>
      </div>

      {/* Layer 1: Campus backdrop, stage characters, and bottom tomato tab */}
      <HeroStage
        stageRef={stageRef}
        tabRef={tabRef}
        meera={{
          root: meeraRoot,
          restingArm: meeraRestArm,
          extendedArm: meeraWaveArm,
        }}
        riya={{
          root: riyaRoot,
          restingArm: riyaRestArm,
          extendedArm: riyaWaveArm,
        }}
        farhan={{
          root: farhanRoot,
          leftLeg: farhanLeftLeg,
          rightLeg: farhanRightLeg,
          restingArm: farhanRestArm,
          extendedArm: farhanExtArm,
          bulb: farhanBulb,
        }}
        you={{
          root: youRoot,
          leftLeg: youLeftLeg,
          rightLeg: youRightLeg,
          restingArm: youRestArm,
          extendedArm: youExtArm,
          bulb: youBulb,
        }}
        onScrollTabClick={() => scrollToSection("group-chat", 900)}
        scrollTabTitle={HERO_COPY.scrollTabTitle}
        scrollTabSubtitle={HERO_COPY.scrollTabSubtitle}
      />
    </section>
  );
}
