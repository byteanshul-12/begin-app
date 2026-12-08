import { WHAT_BRINGS_YOU_COPY } from "~/features/landing/copy";
import { Button } from "~/components/ui";
import { useLandingStore } from "~/stores/landingStore";
import { scrollToSection } from "~/components/motion/scrollToSection";
import youUrl from "~/assets/characters/you.svg";
import devUrl from "~/assets/characters/dev.svg";
import sanaUrl from "~/assets/characters/sana.svg";

export function WhatBringsYou() {
  const bringsYouTab = useLandingStore((s) => s.bringsYouTab);
  const setBringsYouTab = useLandingStore((s) => s.setBringsYouTab);

  const activeTab =
    WHAT_BRINGS_YOU_COPY.tabs.find((t) => t.id === bringsYouTab) ??
    WHAT_BRINGS_YOU_COPY.tabs[0];

  return (
    <section id="what-brings-you" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-[600px] mx-auto">
          <h2 className="type-section text-ink">
            {WHAT_BRINGS_YOU_COPY.heading}
          </h2>
          <p className="type-lead mt-3">{WHAT_BRINGS_YOU_COPY.lead}</p>
        </div>

        {/* 3 characters */}
        <div className="mt-8 flex flex-col items-center">
          <div className="flex items-end justify-center gap-3 sm:gap-5">
            <img
              src={youUrl}
              alt=""
              aria-hidden="true"
              className="h-[104px] sm:h-[120px] w-auto object-contain"
            />
            <img
              src={devUrl}
              alt=""
              aria-hidden="true"
              className="h-[104px] sm:h-[120px] w-auto object-contain"
            />
            <img
              src={sanaUrl}
              alt=""
              aria-hidden="true"
              className="h-[104px] sm:h-[120px] w-auto object-contain"
            />
          </div>
          <div className="w-[280px] sm:w-[340px] border-b-2 border-ink -mt-1" />
        </div>

        {/* Segmented tabs */}
        <div className="mt-6 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center gap-1 rounded-[10px] border border-line bg-paper p-1"
            role="tablist"
            aria-label="What brings you here"
          >
            {WHAT_BRINGS_YOU_COPY.tabs.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setBringsYouTab(tab.id)}
                  className={[
                    "px-4 py-2 rounded-[8px] text-[13px] sm:text-[14px] font-medium cursor-pointer",
                    "transition-colors duration-[200ms]",
                    isSelected
                      ? "bg-ink text-white"
                      : "text-ink hover:bg-white/70",
                  ].join(" ")}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active card */}
        <div className="mt-8 mx-auto max-w-[680px] rounded-[16px] border border-line bg-white p-6 sm:p-8">
          <h3 className="type-heading text-ink">{activeTab.cardTitle}</h3>
          <p className="mt-1.5 text-[14px] text-secondary">
            {activeTab.cardSubtitle}
          </p>

          <ul className="mt-6 divide-y divide-line border-t border-b border-line">
            {activeTab.items.map((item) => (
              <li
                key={item}
                className="py-3.5 flex items-center gap-3 text-[14px] text-ink"
              >
                <span
                  aria-hidden="true"
                  className="w-4 h-4 rounded-[4px] border border-line shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Button
              variant="primary"
              size="md"
              onClick={() => scrollToSection("pull-up-a-chair", 900)}
            >
              {activeTab.cta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
