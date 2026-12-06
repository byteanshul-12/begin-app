import { HERO_COPY } from "~/features/landing/copy";
import { Button } from "~/components/ui";
import {
  HeroBackdropScene,
  InkFolkPill,
  PaperYouPill,
  TomatoFolkPill,
} from "~/components/art/Hero";
import { useInView } from "~/components/motion/useInView";
import { useReducedMotion } from "~/components/motion/useReducedMotion";
import { scrollToSection } from "~/components/motion/scrollToSection";

export function Hero() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 });
  const reducedMotion = useReducedMotion();
  const isPaused = !inView || reducedMotion;

  return (
    <section
      id="top"
      ref={ref}
      data-paused={isPaused ? "true" : "false"}
      className="lg:min-h-[calc(100svh-68px)] flex flex-col justify-between pt-6 sm:pt-10 lg:pt-12 bg-white"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 flex flex-col items-center text-center lg:my-auto">
        <h1 className="type-display text-ink max-w-[1040px]">
          <span className="block">
            {HERO_COPY.line1}
            <TomatoFolkPill />
          </span>
          <span className="block mt-1 sm:mt-2">
            {HERO_COPY.line2}
            <PaperYouPill />
          </span>
          <span className="block mt-1 sm:mt-2">
            {HERO_COPY.line3Start}
            <InkFolkPill />
            {HERO_COPY.line3End}
          </span>
        </h1>

        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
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

      <HeroBackdropScene
        onScrollTabClick={() => scrollToSection("group-chat", 900)}
        scrollTabTitle={HERO_COPY.scrollTabTitle}
        scrollTabSubtitle={HERO_COPY.scrollTabSubtitle}
      />
    </section>
  );
}
