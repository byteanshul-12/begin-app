import { WHAT_YOU_CAN_DO_COPY } from "~/features/landing/copy";
import { Avatar, Button } from "~/components/ui";
import { useLandingStore } from "~/stores/landingStore";
import discoveryIconUrl from "~/assets/icons/discovery.svg";
import profilesIconUrl from "~/assets/icons/profiles.svg";
import venturePagesIconUrl from "~/assets/icons/venture-pages.svg";
import openCallsIconUrl from "~/assets/icons/open-calls.svg";
import messagesIconUrl from "~/assets/icons/messages.svg";
import verificationIconUrl from "~/assets/icons/verification.svg";

const ICON_MAP: Record<string, string> = {
  discovery: discoveryIconUrl,
  profiles: profilesIconUrl,
  "venture-pages": venturePagesIconUrl,
  "open-calls": openCallsIconUrl,
  messages: messagesIconUrl,
  verification: verificationIconUrl,
};

export function WhatYouCanDo() {
  const activeFeatureId = useLandingStore((s) => s.activeFeatureId);
  const setActiveFeatureId = useLandingStore((s) => s.setActiveFeatureId);
  const activeScope = useLandingStore((s) => s.activeScope);
  const setActiveScope = useLandingStore((s) => s.setActiveScope);

  const activeFeature =
    WHAT_YOU_CAN_DO_COPY.items.find((item) => item.id === activeFeatureId) ??
    WHAT_YOU_CAN_DO_COPY.items[0];
  const people = WHAT_YOU_CAN_DO_COPY.peopleByScope[activeScope];

  return (
    <section id="features" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[660px]">
          <h2 className="type-section text-ink">
            {WHAT_YOU_CAN_DO_COPY.heading}
          </h2>
          <p className="type-lead mt-4">{WHAT_YOU_CAN_DO_COPY.lead}</p>
        </div>

        <div className="mt-10 rounded-[18px] border border-line bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left slash menu */}
          <div className="lg:col-span-5 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-line">
            <div className="text-[12px] text-secondary">
              {WHAT_YOU_CAN_DO_COPY.breadcrumb}
            </div>
            <div className="mt-2 font-display font-semibold text-[22px] sm:text-[26px] leading-tight text-secondary/75">
              <span className="text-tomato mr-1.5">/</span>
              {WHAT_YOU_CAN_DO_COPY.prompt}
            </div>

            <div
              className="mt-5 rounded-[12px] border border-line p-2 space-y-1"
              role="tablist"
              aria-label="Begin features"
            >
              {WHAT_YOU_CAN_DO_COPY.items.map((item) => {
                const isActive = item.id === activeFeature.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFeatureId(item.id)}
                    className={[
                      "w-full flex items-center gap-3.5 px-3 py-2.5 rounded-[8px] text-left cursor-pointer",
                      "transition-colors duration-[200ms]",
                      isActive ? "bg-paper" : "hover:bg-paper/60",
                    ].join(" ")}
                  >
                    <img
                      src={ICON_MAP[item.id]}
                      alt=""
                      aria-hidden="true"
                      className="w-6 h-6 shrink-0 object-contain"
                    />
                    <div>
                      <div className="text-[14px] font-medium text-ink">
                        {item.title}
                      </div>
                      <div className="text-[12px] text-secondary">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right detail panel */}
          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center">
            <p className="text-[16px] leading-relaxed text-ink max-w-[520px]">
              {activeFeature.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {WHAT_YOU_CAN_DO_COPY.scopes.map((scope) => {
                const isSelected = scope.id === activeScope;
                return (
                  <button
                    key={scope.id}
                    type="button"
                    onClick={() => setActiveScope(scope.id)}
                    className={[
                      "px-3.5 py-1.5 rounded-[8px] text-[13px] font-medium cursor-pointer",
                      "transition-colors duration-[200ms]",
                      isSelected
                        ? "bg-ink text-white"
                        : "bg-paper text-secondary hover:text-ink",
                    ].join(" ")}
                  >
                    {scope.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 divide-y divide-line">
              {people.map((person) => (
                <div
                  key={person.name}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <Avatar size="sm" />
                    <div>
                      <div className="text-[14px] font-medium text-ink">
                        {person.name}
                      </div>
                      <div className="text-[12px] text-secondary">
                        {person.detail}
                      </div>
                    </div>
                  </div>
                  <Button variant="subtle" size="sm">
                    {activeFeature.actionLabel}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
