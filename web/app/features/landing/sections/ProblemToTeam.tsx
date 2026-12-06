import { PROBLEM_TO_TEAM_COPY } from "~/features/landing/copy";
import { Avatar, Button } from "~/components/ui";
import youUrl from "~/assets/characters/you.svg";
import meeraUrl from "~/assets/characters/meera.svg";
import kabirUrl from "~/assets/characters/kabir.svg";
import devUrl from "~/assets/characters/dev.svg";
import redMeeraUrl from "~/assets/pills/red-meera.svg";
import redDevUrl from "~/assets/pills/red-dev.svg";
import redSanaUrl from "~/assets/pills/red-sana.svg";

export function ProblemToTeam() {
  const { step1, step2, step3 } = PROBLEM_TO_TEAM_COPY;

  return (
    <section id="how-it-works" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[660px]">
          <h2 className="type-section text-ink">
            {PROBLEM_TO_TEAM_COPY.heading}
          </h2>
          <p className="type-lead mt-4">{PROBLEM_TO_TEAM_COPY.lead}</p>
        </div>

        <div className="mt-12 sm:mt-14 space-y-14 sm:space-y-16">
          {/* Step 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 max-w-[420px]">
              <h3 className="type-heading text-ink">{step1.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-secondary">
                {step1.body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[18px] bg-paper p-5 sm:p-8">
                <div className="rounded-[12px] border border-line bg-white p-5 sm:p-6">
                  <div className="text-[12px] text-secondary">
                    {step1.cardLabel}
                  </div>
                  <div className="mt-1.5 text-[20px] font-display font-semibold text-ink">
                    {step1.ventureTitle}
                  </div>
                  <p className="mt-2 text-[14px] text-secondary leading-relaxed">
                    {step1.ventureProblem}
                  </p>

                  <div className="mt-5 rounded-[10px] border border-line px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[14px] font-medium text-ink">
                        {step1.roleTitle}
                      </div>
                      <div className="text-[12px] text-secondary mt-0.5">
                        {step1.roleHours}
                      </div>
                    </div>
                    <Button variant="primary" size="sm">
                      {step1.roleButton}
                    </Button>
                  </div>
                </div>

                <div className="mt-5 flex flex-col items-center">
                  <img
                    src={youUrl}
                    alt=""
                    aria-hidden="true"
                    className="h-[104px] w-auto object-contain"
                  />
                  <div className="w-full border-b-2 border-ink -mt-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="rounded-[18px] bg-paper p-5 sm:p-8">
                <div className="rounded-[12px] border border-line bg-white divide-y divide-line">
                  {step2.replies.map((reply) => (
                    <div
                      key={reply.name}
                      className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        <Avatar size="sm" />
                        <div>
                          <div className="flex items-center gap-2 text-[14px]">
                            <span className="font-semibold text-ink">
                              {reply.name}
                            </span>
                            <span className="text-[12px] text-secondary">
                              {reply.distance}
                            </span>
                          </div>
                          <p className="text-[13px] text-secondary mt-0.5">
                            {reply.quote}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="self-start sm:self-center"
                      >
                        {reply.action}
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-col items-center">
                  <div className="flex items-end justify-center gap-12 sm:gap-20">
                    <img
                      src={meeraUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[104px] w-auto object-contain"
                    />
                    <img
                      src={kabirUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[104px] w-auto object-contain"
                    />
                  </div>
                  <div className="w-full border-b-2 border-ink -mt-1" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 max-w-[420px]">
              <h3 className="type-heading text-ink">{step2.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-secondary">
                {step2.body}
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 max-w-[420px]">
              <h3 className="type-heading text-ink">{step3.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-secondary">
                {step3.body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[18px] bg-paper p-5 sm:p-8">
                <div className="rounded-[12px] border border-line bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-[18px] font-display font-semibold text-ink">
                      {step3.cardTitle}
                    </div>
                    <div className="flex items-center -space-x-1.5" aria-hidden="true">
                      <span className="w-7 h-7 rounded-full bg-tomato border border-white inline-flex items-end justify-center overflow-hidden">
                        <img src={redMeeraUrl} alt="" className="h-6 w-auto" />
                      </span>
                      <span className="w-7 h-7 rounded-full bg-paper border border-white inline-flex items-end justify-center overflow-hidden">
                        <img src={redDevUrl} alt="" className="h-6 w-auto" />
                      </span>
                      <span className="w-7 h-7 rounded-full bg-paper border border-white inline-flex items-end justify-center overflow-hidden">
                        <img src={redSanaUrl} alt="" className="h-6 w-auto" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {step3.messages.map((msg) => (
                      <div
                        key={msg.sender}
                        className={[
                          "rounded-[8px] px-3.5 py-2.5 text-[13px]",
                          msg.isYou
                            ? "bg-ink text-white"
                            : "bg-paper text-ink",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "font-medium mr-2",
                            msg.isYou ? "text-white/75" : "text-secondary",
                          ].join(" ")}
                        >
                          {msg.sender}
                        </span>
                        <span>{msg.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3.5 text-[12px] text-secondary">
                    <span>{step3.sharedLabel}</span>
                    <span className="ml-2 font-medium text-ink">
                      {step3.sharedTarget}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col items-center">
                  <div className="flex items-end justify-center gap-3 sm:gap-5">
                    <img
                      src={meeraUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[104px] w-auto object-contain"
                    />
                    <img
                      src={youUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[104px] w-auto object-contain"
                    />
                    <img
                      src={devUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-[104px] w-auto object-contain"
                    />
                  </div>
                  <div className="w-full border-b-2 border-ink -mt-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
