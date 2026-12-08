import { VENTURES_COPY } from "~/features/landing/copy";
import { Badge, Button } from "~/components/ui";
import { useLandingStore } from "~/stores/landingStore";
import { scrollToSection } from "~/components/motion/scrollToSection";
import washerIconUrl from "~/assets/icons/washer.svg";
import dropIconUrl from "~/assets/icons/drop.svg";
import clockIconUrl from "~/assets/icons/clock.svg";
import chatIconUrl from "~/assets/icons/chat.svg";
import meeraUrl from "~/assets/characters/meera.svg";
import devUrl from "~/assets/characters/dev.svg";
import openSpotUrl from "~/assets/scenes/open-spot.svg";

const VENTURE_ICONS: Record<string, string> = {
  "hostel-laundry": washerIconUrl,
  "tank-watch": dropIconUrl,
  "canteen-queue": clockIconUrl,
  "notes-bot": chatIconUrl,
};

export function Ventures() {
  const activeVentureId = useLandingStore((s) => s.activeVentureId);
  const setActiveVentureId = useLandingStore((s) => s.setActiveVentureId);

  const activeVenture =
    VENTURES_COPY.ventures.find((v) => v.id === activeVentureId) ??
    VENTURES_COPY.ventures[0];

  const activeStageIndex = VENTURES_COPY.stages.indexOf(activeVenture.stage);

  return (
    <section id="ventures" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[660px]">
          <h2 className="type-section text-ink">{VENTURES_COPY.heading}</h2>
          <p className="type-lead mt-4">{VENTURES_COPY.lead}</p>
        </div>

        <div className="mt-10 rounded-[18px] border border-line bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left venture selector list */}
          <div className="lg:col-span-4 bg-paper p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-line flex flex-col justify-between gap-6">
            <div className="space-y-2" role="tablist" aria-label="Example ventures">
              {VENTURES_COPY.ventures.map((venture) => {
                const isActive = venture.id === activeVenture.id;
                return (
                  <button
                    key={venture.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveVentureId(venture.id)}
                    className={[
                      "w-full flex items-center gap-3.5 px-3.5 py-3 rounded-[10px] text-left cursor-pointer",
                      "transition-colors duration-[200ms]",
                      isActive
                        ? "bg-white border border-line"
                        : "border border-transparent hover:bg-white/60",
                    ].join(" ")}
                  >
                    <span className="w-9 h-9 rounded-[8px] border border-line bg-white flex items-center justify-center shrink-0">
                      <img
                        src={VENTURE_ICONS[venture.id]}
                        alt=""
                        aria-hidden="true"
                        className="w-5 h-5 object-contain"
                      />
                    </span>
                    <div>
                      <div className="text-[14px] font-medium text-ink">
                        {venture.name}
                      </div>
                      <div className="text-[12px] text-secondary">
                        {venture.stage}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="text-[12px] text-secondary px-1">
              {VENTURES_COPY.footnote}
            </p>
          </div>

          {/* Right venture detail */}
          <div className="lg:col-span-8 p-5 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="text-[12px] text-secondary">
                {activeVenture.college}
              </div>
              <Badge variant="paper">{activeVenture.stage}</Badge>
            </div>

            <h3 className="mt-2 font-display font-semibold text-[26px] sm:text-[32px] leading-tight text-ink">
              {activeVenture.name}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-secondary max-w-[600px]">
              {activeVenture.problem}
            </p>

            {/* Stage progress bar */}
            <div className="mt-7 grid grid-cols-5 gap-2">
              {VENTURES_COPY.stages.map((stage, idx) => {
                const isCurrent = idx === activeStageIndex;
                return (
                  <div key={stage}>
                    <div
                      className={[
                        "h-[2px] w-full mb-2",
                        isCurrent ? "bg-tomato" : "bg-line",
                      ].join(" ")}
                    />
                    <div
                      className={[
                        "text-[11px] sm:text-[12px]",
                        isCurrent
                          ? "font-medium text-ink"
                          : "text-secondary/75",
                      ].join(" ")}
                    >
                      {stage}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* In the team + Open role */}
            <div className="mt-6 rounded-[14px] bg-paper p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7">
                <div className="text-[12px] text-secondary mb-3">
                  {VENTURES_COPY.inTheTeamLabel}
                </div>
                <div className="flex items-end gap-3 sm:gap-4 border-b-2 border-ink pb-0 w-fit pr-4">
                  <div className="flex flex-col items-center">
                    <img
                      src={meeraUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[88px] w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <img
                      src={devUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[88px] w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <img
                      src={openSpotUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[88px] w-auto object-contain"
                    />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-8 sm:gap-9 text-[12px] pl-3">
                  <span className="text-secondary">
                    {activeVenture.team[0]}
                  </span>
                  <span className="text-secondary">
                    {activeVenture.team[1]}
                  </span>
                  <span className="font-medium text-ink">
                    {VENTURES_COPY.openLabel}
                  </span>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="text-[12px] text-secondary">
                  {VENTURES_COPY.openRoleLabel}
                </div>
                <div className="mt-1 text-[16px] font-semibold text-ink">
                  {activeVenture.openRole}
                </div>
                <div className="mt-0.5 text-[13px] text-secondary">
                  {activeVenture.openHours}
                </div>
                <div className="mt-4">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => scrollToSection("pull-up-a-chair", 900)}
                  >
                    {VENTURES_COPY.openRoleCta}
                  </Button>
                </div>
              </div>
            </div>

            {/* Latest update */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="text-[12px] text-secondary">
                  {VENTURES_COPY.latestUpdateLabel}
                </div>
                <div className="mt-0.5 text-[14px] font-medium text-ink">
                  {activeVenture.latestUpdate}
                </div>
              </div>
              <div className="text-[12px] text-secondary">
                {activeVenture.updatedAt}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
