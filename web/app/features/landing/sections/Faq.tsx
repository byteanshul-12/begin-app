import { FAQ_COPY } from "~/features/landing/copy";
import { useLandingStore } from "~/stores/landingStore";
import sanaUrl from "~/assets/characters/sana.svg";
import youUrl from "~/assets/characters/you.svg";

export function Faq() {
  const openFaqIndex = useLandingStore((s) => s.openFaqIndex);
  const toggleFaqIndex = useLandingStore((s) => s.toggleFaqIndex);

  return (
    <section id="questions" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <h2 className="type-section text-ink max-w-[300px]">
              {FAQ_COPY.heading}
            </h2>

            <div className="mt-10 hidden lg:flex flex-col items-start">
              <div className="flex items-end gap-2 pl-2">
                <img
                  src={sanaUrl}
                  alt=""
                  aria-hidden="true"
                  className="h-[118px] w-auto object-contain"
                />
                <img
                  src={youUrl}
                  alt=""
                  aria-hidden="true"
                  className="h-[118px] w-auto object-contain"
                />
              </div>
              <div className="w-[190px] border-b-2 border-ink -mt-1" />
            </div>
          </div>

          {/* Right accordion */}
          <div className="lg:col-span-8 divide-y divide-line border-t border-b border-line">
            {FAQ_COPY.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaqIndex(idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-[16px] sm:text-[17px] font-semibold text-ink">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[20px] leading-none text-secondary group-hover:text-ink shrink-0 w-6 text-center"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen ? (
                    <p className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-secondary max-w-[600px]">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
