import type { RefObject } from "react";
import redMeeraUrl from "~/assets/pills/red-meera.svg";
import redDevUrl from "~/assets/pills/red-dev.svg";
import redSanaUrl from "~/assets/pills/red-sana.svg";
import inkDevUrl from "~/assets/pills/ink-dev.svg";
import inkMeeraUrl from "~/assets/pills/ink-meera.svg";
import tabSanaUrl from "~/assets/pills/tab-sana.svg";
import backdropHostelUrl from "~/assets/scenes/backdrop-1.svg";
import backdropLibraryUrl from "~/assets/scenes/backdrop-2.svg";
import backdropCanteenUrl from "~/assets/scenes/backdrop-3.svg";
import backdropGateUrl from "~/assets/scenes/backdrop-4.svg";
import {
  FarhanStageSvg,
  MeeraStageSvg,
  PaperPlaneSvg,
  PaperYouSvg,
  RiyaStageSvg,
  YouStageSvg,
  type StageCharacterRefs,
} from "./Character";

export function TomatoFolkPill({
  charRefs,
}: {
  charRefs: [
    RefObject<HTMLImageElement | null>,
    RefObject<HTMLImageElement | null>,
    RefObject<HTMLImageElement | null>,
  ];
}) {
  return (
    <span aria-hidden="true" className="hero-pill bg-tomato px-[0.22em] gap-[0.04em] ml-[0.18em]">
      <img
        ref={charRefs[0]}
        src={redMeeraUrl}
        alt=""
        className="h-[0.95em] w-auto translate-y-[0.08em] object-contain"
      />
      <img
        ref={charRefs[1]}
        src={redDevUrl}
        alt=""
        className="h-[0.95em] w-auto translate-y-[0.08em] object-contain"
      />
      <img
        ref={charRefs[2]}
        src={redSanaUrl}
        alt=""
        className="h-[0.95em] w-auto translate-y-[0.08em] object-contain"
      />
    </span>
  );
}

export function PaperYouPill({
  youRef,
  bulbRef,
}: {
  youRef: RefObject<HTMLSpanElement | null>;
  bulbRef: RefObject<SVGPathElement | null>;
}) {
  return (
    <span aria-hidden="true" className="hero-pill bg-paper px-[0.28em] ml-[0.18em]">
      <span ref={youRef} className="inline-flex items-end translate-y-[0.08em]">
        <PaperYouSvg bulbRef={bulbRef} className="h-[0.95em] w-auto" />
      </span>
    </span>
  );
}

export function InkFolkPill({
  charRefs,
}: {
  charRefs: [
    RefObject<HTMLImageElement | null>,
    RefObject<HTMLImageElement | null>,
  ];
}) {
  return (
    <span aria-hidden="true" className="hero-pill bg-ink px-[0.22em] gap-[0.06em] mx-[0.18em]">
      <img
        ref={charRefs[0]}
        src={inkDevUrl}
        alt=""
        className="h-[0.95em] w-auto translate-y-[0.08em] object-contain"
      />
      <img
        ref={charRefs[1]}
        src={inkMeeraUrl}
        alt=""
        className="h-[0.95em] w-auto translate-y-[0.08em] object-contain"
      />
    </span>
  );
}

export function HeroSkyLayer({
  planeRef,
}: {
  planeRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <div
        ref={planeRef}
        className="absolute top-0 left-0 will-change-transform"
        style={{
          opacity: 0,
          width: "38px",
          height: "34px",
          marginLeft: "-19px",
          marginTop: "-17px",
        }}
      >
        <PaperPlaneSvg />
      </div>
    </div>
  );
}

export interface HeroStageProps {
  stageRef: RefObject<HTMLDivElement | null>;
  tabRef: RefObject<HTMLAnchorElement | null>;
  meera: StageCharacterRefs;
  riya: StageCharacterRefs;
  farhan: StageCharacterRefs;
  you: StageCharacterRefs;
  onScrollTabClick: () => void;
  scrollTabTitle: string;
  scrollTabSubtitle: string;
}

export function HeroStage({
  stageRef,
  tabRef,
  meera,
  riya,
  farhan,
  you,
  onScrollTabClick,
  scrollTabTitle,
  scrollTabSubtitle,
}: HeroStageProps) {
  return (
    <div ref={stageRef} className="relative z-0 w-full mt-8 sm:mt-10 lg:mt-auto pt-2">
      <div className="mx-auto max-w-[1280px] px-3 sm:px-8 flex items-end justify-between gap-1 sm:gap-4">
        {/* Left campus half: Hostel (Meera) + Library (Riya) */}
        <div className="flex items-end gap-1 sm:gap-3 lg:gap-6 flex-1 justify-start">
          <div className="relative flex items-end">
            <img
              src={backdropHostelUrl}
              alt=""
              aria-hidden="true"
              className="hidden md:block h-[115px] lg:h-[168px] w-auto object-contain object-bottom opacity-80 pointer-events-none select-none"
            />
            <div
              ref={meera.root}
              className="hero-stage-char md:-ml-12 relative z-10 shrink-0"
            >
              <MeeraStageSvg
                restingArm={meera.restingArm}
                extendedArm={meera.extendedArm}
                className="h-[64px] sm:h-[88px] lg:h-[108px] w-auto"
              />
            </div>
          </div>

          <div className="relative flex items-end">
            <img
              src={backdropLibraryUrl}
              alt=""
              aria-hidden="true"
              className="hidden md:block h-[110px] lg:h-[162px] w-auto object-contain object-bottom opacity-80 pointer-events-none select-none"
            />
            <div
              ref={riya.root}
              className="hero-stage-char md:-ml-10 relative z-10 shrink-0"
            >
              <RiyaStageSvg
                restingArm={riya.restingArm}
                extendedArm={riya.extendedArm}
                className="h-[64px] sm:h-[88px] lg:h-[108px] w-auto"
              />
            </div>
          </div>
        </div>

        {/* Center tomato scroll tab */}
        <a
          ref={tabRef}
          href="#group-chat"
          onClick={(e) => {
            e.preventDefault();
            onScrollTabClick();
          }}
          className="shrink-0 bg-tomato text-ink rounded-t-[16px] sm:rounded-t-[20px] px-3 sm:px-6 pt-2.5 sm:pt-3.5 pb-3 sm:pb-4 flex items-center gap-2 sm:gap-3.5 text-left cursor-pointer hover:opacity-95 transition-opacity duration-[200ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <img
            src={tabSanaUrl}
            alt=""
            aria-hidden="true"
            className="h-[46px] sm:h-[70px] w-auto object-contain -mb-3 sm:-mb-4 shrink-0"
          />
          <div>
            <div className="text-[12px] sm:text-[15px] font-semibold leading-snug text-ink whitespace-nowrap">
              {scrollTabTitle}
            </div>
            <div className="hidden sm:block text-[13px] text-ink/80 leading-snug mt-0.5 whitespace-nowrap">
              {scrollTabSubtitle}
            </div>
          </div>
        </a>

        {/* Right campus half: Canteen (Farhan) + Gate (You) */}
        <div className="flex items-end gap-1 sm:gap-3 lg:gap-6 flex-1 justify-end">
          <div className="relative flex items-end">
            <img
              src={backdropCanteenUrl}
              alt=""
              aria-hidden="true"
              className="hidden md:block h-[110px] lg:h-[160px] w-auto object-contain object-bottom opacity-80 pointer-events-none select-none"
            />
            <div
              ref={farhan.root}
              className="hero-stage-char md:-ml-12 relative z-10 shrink-0"
            >
              <FarhanStageSvg
                leftLeg={farhan.leftLeg}
                rightLeg={farhan.rightLeg}
                restingArm={farhan.restingArm}
                extendedArm={farhan.extendedArm}
                bulb={farhan.bulb}
                className="h-[64px] sm:h-[88px] lg:h-[108px] w-auto"
              />
            </div>
          </div>

          <div className="relative flex items-end">
            <div
              ref={you.root}
              className="hero-stage-char md:-mr-10 relative z-10 shrink-0"
            >
              <YouStageSvg
                leftLeg={you.leftLeg}
                rightLeg={you.rightLeg}
                restingArm={you.restingArm}
                extendedArm={you.extendedArm}
                bulb={you.bulb}
                className="h-[64px] sm:h-[88px] lg:h-[108px] w-auto"
              />
            </div>
            <img
              src={backdropGateUrl}
              alt=""
              aria-hidden="true"
              className="hidden md:block h-[116px] lg:h-[172px] w-auto object-contain object-bottom opacity-80 pointer-events-none select-none"
            />
          </div>
        </div>
      </div>

      {/* Ground line */}
      <div className="w-full border-b-2 border-ink" />
    </div>
  );
}
