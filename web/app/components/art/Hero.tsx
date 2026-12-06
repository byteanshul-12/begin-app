import type { CSSProperties } from "react";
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
import { PaperYouSvg } from "./Character";

export function TomatoFolkPill() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-end justify-center gap-0.5 sm:gap-1 bg-tomato rounded-full px-3 sm:px-5 h-[44px] sm:h-[58px] lg:h-[74px] overflow-hidden align-middle ml-2 sm:ml-3"
    >
      <img
        src={redMeeraUrl}
        alt=""
        style={{ "--hero-delay": "220ms" } as CSSProperties}
        className="hero-anim-folk h-[48px] sm:h-[62px] lg:h-[78px] w-auto translate-y-1.5 object-contain"
      />
      <img
        src={redDevUrl}
        alt=""
        style={{ "--hero-delay": "440ms" } as CSSProperties}
        className="hero-anim-folk h-[48px] sm:h-[62px] lg:h-[78px] w-auto translate-y-1.5 object-contain"
      />
      <img
        src={redSanaUrl}
        alt=""
        style={{ "--hero-delay": "660ms" } as CSSProperties}
        className="hero-anim-folk h-[48px] sm:h-[62px] lg:h-[78px] w-auto translate-y-1.5 object-contain"
      />
    </span>
  );
}

export function PaperYouPill() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-end justify-center bg-paper rounded-full px-4 sm:px-7 h-[44px] sm:h-[58px] lg:h-[74px] overflow-hidden align-middle ml-2 sm:ml-3"
    >
      <PaperYouSvg className="hero-anim-you h-[48px] sm:h-[62px] lg:h-[78px] w-auto translate-y-1.5" />
    </span>
  );
}

export function InkFolkPill() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-end justify-center gap-1 sm:gap-2 bg-ink rounded-full px-3 sm:px-5 h-[44px] sm:h-[58px] lg:h-[74px] overflow-hidden align-middle mx-2 sm:mx-3"
    >
      <img
        src={inkDevUrl}
        alt=""
        style={{ "--hero-delay": "880ms" } as CSSProperties}
        className="hero-anim-folk h-[48px] sm:h-[62px] lg:h-[78px] w-auto translate-y-1.5 object-contain"
      />
      <img
        src={inkMeeraUrl}
        alt=""
        style={{ "--hero-delay": "1100ms" } as CSSProperties}
        className="hero-anim-folk h-[48px] sm:h-[62px] lg:h-[78px] w-auto translate-y-1.5 object-contain"
      />
    </span>
  );
}

export function HeroBackdropScene({
  onScrollTabClick,
  scrollTabTitle,
  scrollTabSubtitle,
}: {
  onScrollTabClick: () => void;
  scrollTabTitle: string;
  scrollTabSubtitle: string;
}) {
  return (
    <div className="relative w-full mt-8 sm:mt-10 lg:mt-auto pt-2 lg:pt-6">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 flex items-end justify-between gap-2">
        <div className="hidden sm:flex items-end gap-4 lg:gap-8 pointer-events-none select-none opacity-85">
          <img
            src={backdropHostelUrl}
            alt=""
            aria-hidden="true"
            className="h-[120px] lg:h-[175px] w-auto object-contain object-bottom"
          />
          <img
            src={backdropLibraryUrl}
            alt=""
            aria-hidden="true"
            className="h-[116px] lg:h-[170px] w-auto object-contain object-bottom"
          />
        </div>

        <button
          type="button"
          onClick={onScrollTabClick}
          className="hero-anim-tab mx-auto sm:mx-0 shrink-0 bg-tomato text-ink rounded-t-[20px] px-5 sm:px-7 pt-3.5 pb-4 flex items-center gap-3.5 text-left cursor-pointer hover:opacity-95 transition-opacity duration-[200ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <img
            src={tabSanaUrl}
            alt=""
            aria-hidden="true"
            className="h-[64px] sm:h-[78px] w-auto object-contain -mb-4 shrink-0"
          />
          <div>
            <div className="text-[14px] sm:text-[15px] font-semibold leading-snug text-ink">
              {scrollTabTitle}
            </div>
            <div className="text-[13px] text-ink/80 leading-snug mt-0.5">
              {scrollTabSubtitle}
            </div>
          </div>
        </button>

        <div className="hidden sm:flex items-end gap-4 lg:gap-8 pointer-events-none select-none opacity-85">
          <img
            src={backdropCanteenUrl}
            alt=""
            aria-hidden="true"
            className="h-[115px] lg:h-[168px] w-auto object-contain object-bottom"
          />
          <img
            src={backdropGateUrl}
            alt=""
            aria-hidden="true"
            className="h-[122px] lg:h-[180px] w-auto object-contain object-bottom"
          />
        </div>
      </div>
      <div className="w-full border-b border-line" />
    </div>
  );
}
