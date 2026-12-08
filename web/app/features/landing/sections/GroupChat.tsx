import { GROUP_CHAT_COPY } from "~/features/landing/copy";
import youUrl from "~/assets/characters/you.svg";
import meeraUrl from "~/assets/characters/meera.svg";

export function GroupChat() {
  return (
    <section
      id="group-chat"
      className="bg-white py-9 sm:py-11 border-b border-line/60"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[660px]">
          <h2 className="type-section text-ink">{GROUP_CHAT_COPY.heading}</h2>
          <p className="type-lead mt-4">{GROUP_CHAT_COPY.lead}</p>
        </div>

        <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-line/70 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 relative">
          {/* Vertical divider on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-10 bottom-0 w-px bg-line/70"
          />

          {/* Left column: In a group chat */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="type-heading text-ink mb-6">
                {GROUP_CHAT_COPY.leftTitle}
              </h3>

              <div className="space-y-2.5 max-w-[460px]">
                {GROUP_CHAT_COPY.leftMessages.map((msg, idx) => {
                  const offsets = [
                    "ml-0",
                    "ml-4 sm:ml-6",
                    "ml-0",
                    "ml-6 sm:ml-9",
                    "ml-2 sm:ml-3",
                    "ml-0",
                  ];
                  return (
                    <div
                      key={`${msg.sender}-${idx}`}
                      className={[
                        "rounded-[10px] px-4 py-2.5 text-[14px] leading-snug w-fit max-w-full",
                        offsets[idx] ?? "",
                        msg.isYou
                          ? "bg-ink text-white"
                          : "bg-paper text-secondary",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "font-medium mr-2.5",
                          msg.isYou ? "text-white/75" : "text-secondary/80",
                        ].join(" ")}
                      >
                        {msg.sender}
                      </span>
                      <span className={msg.isYou ? "text-white" : "text-ink"}>
                        {msg.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-8 text-[13px] text-secondary">
              {GROUP_CHAT_COPY.leftCaption}
            </p>
          </div>

          {/* Right column: On Begin */}
          <div className="flex flex-col justify-between lg:pl-4">
            <div>
              <h3 className="type-heading text-ink mb-6">
                {GROUP_CHAT_COPY.rightTitle}
              </h3>

              <div className="rounded-[12px] border border-ink bg-white p-5 max-w-[460px]">
                <div className="text-[12px] text-secondary">
                  {GROUP_CHAT_COPY.rightVenture}
                </div>
                <div className="mt-1 text-[18px] font-display font-semibold text-ink">
                  {GROUP_CHAT_COPY.rightRole}
                </div>
                <div className="mt-1 text-[13px] text-secondary">
                  {GROUP_CHAT_COPY.rightMeta}
                </div>
              </div>

              <div className="mt-4 sm:ml-8 rounded-[12px] bg-paper p-4 max-w-[430px]">
                <div className="text-[13px] font-medium text-ink">
                  {GROUP_CHAT_COPY.rightReplyAuthor}
                </div>
                <div className="mt-0.5 text-[14px] text-secondary">
                  {GROUP_CHAT_COPY.rightReplyText}
                </div>
              </div>

              <div className="mt-6 flex flex-col items-center max-w-[460px]">
                <div className="flex items-end justify-center gap-4">
                  <img
                    src={youUrl}
                    alt=""
                    aria-hidden="true"
                    className="h-[112px] w-auto object-contain"
                  />
                  <img
                    src={meeraUrl}
                    alt=""
                    aria-hidden="true"
                    className="h-[112px] w-auto object-contain"
                  />
                </div>
                <div className="w-[220px] border-b-2 border-ink -mt-1" />
              </div>
            </div>

            <p className="mt-8 text-[13px] text-secondary">
              {GROUP_CHAT_COPY.rightCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
