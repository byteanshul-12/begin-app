import { KNOW_WHO_COPY } from "~/features/landing/copy";
import { Avatar, Badge } from "~/components/ui";

export function KnowWhoYouWorkWith() {
  const { profile } = KNOW_WHO_COPY;

  return (
    <section id="trust" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column */}
          <div className="lg:col-span-5">
            <h2 className="type-section text-ink">{KNOW_WHO_COPY.heading}</h2>
            <p className="type-lead mt-4">{KNOW_WHO_COPY.lead}</p>

            <div className="mt-8 divide-y divide-line border-t border-line">
              {KNOW_WHO_COPY.pillars.map((pillar) => (
                <div key={pillar.title} className="py-5">
                  <h3 className="text-[16px] font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-secondary">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Example profile card */}
          <div className="lg:col-span-7">
            <div className="rounded-[20px] bg-paper p-5 sm:p-8">
              <div className="rounded-[14px] border border-line bg-white p-6 sm:p-7">
                <div className="flex items-start gap-4 pb-5 border-b border-line">
                  <Avatar size="lg" alt="Meera example profile avatar" />
                  <div>
                    <div className="text-[20px] font-display font-semibold text-ink">
                      {profile.name}
                    </div>
                    <div className="text-[14px] text-secondary mt-0.5">
                      {profile.college}
                    </div>
                    <div className="mt-2.5">
                      <Badge variant="paper">{profile.badge}</Badge>
                    </div>
                  </div>
                </div>

                {/* Past work */}
                <div className="py-5 border-b border-line">
                  <div className="text-[12px] text-secondary">
                    {profile.pastWorkLabel}
                  </div>
                  {profile.pastWork.map((item) => (
                    <div
                      key={item.title}
                      className="mt-2 flex items-center justify-between gap-4 text-[14px]"
                    >
                      <span className="font-medium text-ink">{item.title}</span>
                      <span className="text-secondary shrink-0">{item.tag}</span>
                    </div>
                  ))}
                </div>

                {/* Contributions */}
                <div className="py-5 border-b border-line">
                  <div className="text-[12px] text-secondary">
                    {profile.contributionsLabel}
                  </div>
                  <div className="mt-2.5 space-y-2.5">
                    {profile.contributions.map((item) => (
                      <div
                        key={item.text}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-[14px]"
                      >
                        <span className="font-medium text-ink">
                          {item.text}
                        </span>
                        <span className="text-[13px] text-secondary shrink-0">
                          {item.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Can help with */}
                <div className="pt-5">
                  <div className="text-[12px] text-secondary">
                    {profile.canHelpLabel}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-4 text-[14px]">
                    <span className="font-medium text-ink">
                      {profile.canHelp.skill}
                    </span>
                    <span className="text-secondary shrink-0">
                      {profile.canHelp.hours}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[12px] text-secondary">
                {profile.footnote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
