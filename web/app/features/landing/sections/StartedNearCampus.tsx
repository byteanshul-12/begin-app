import { STARTED_NEAR_CAMPUS_COPY } from "~/features/landing/copy";
import { scrollToSection } from "~/components/motion/scrollToSection";
import logoAUrl from "~/assets/logos/logo-a.svg";
import logoBUrl from "~/assets/logos/logo-b.svg";
import logoCUrl from "~/assets/logos/logo-c.svg";
import sanaUrl from "~/assets/characters/sana.svg";

const BOOK_LOGOS: Record<string, string> = {
  google: logoAUrl,
  snapchat: logoBUrl,
  facebook: logoCUrl,
};

const EMPTY_SLOT_HEIGHTS = [
  "h-[250px]",
  "h-[228px]",
  "h-[240px]",
  "h-[256px]",
] as const;

export function StartedNearCampus() {
  return (
    <section id="started-near-campus" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[660px]">
          <h2 className="type-section text-ink">
            {STARTED_NEAR_CAMPUS_COPY.heading}
          </h2>
          <p className="type-lead mt-4">{STARTED_NEAR_CAMPUS_COPY.lead}</p>
        </div>

        <div className="mt-12 overflow-x-auto pb-2">
          <div className="min-w-[740px] lg:min-w-0 pt-6">
            <div className="flex items-end gap-1.5 px-4">
              {/* 3 existing campus-started company books */}
              {STARTED_NEAR_CAMPUS_COPY.books.map((book) => (
                <div
                  key={book.id}
                  tabIndex={0}
                  className="group w-[84px] lg:w-[96px] h-[276px] rounded-[10px] border-[1.5px] border-ink bg-white flex flex-col justify-between items-center py-3 transition-transform duration-[200ms] ease-in-out hover:-translate-y-3 focus-visible:-translate-y-3 focus-visible:outline-none shrink-0"
                >
                  <div className="w-11 h-11 rounded-[8px] border border-line/70 flex items-center justify-center bg-white">
                    <img
                      src={BOOK_LOGOS[book.id]}
                      alt={`${book.name} logo`}
                      className="w-8 h-8 object-contain"
                    />
                  </div>

                  <div className="w-full border-t border-ink/20 pt-3 flex-1 flex items-center justify-center">
                    <div
                      className="flex flex-col items-center justify-center gap-1"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      <span className="font-display font-semibold text-[18px] text-ink leading-none">
                        {book.name}
                      </span>
                      <span className="text-[11px] text-secondary leading-none">
                        {book.origin}
                      </span>
                    </div>
                  </div>

                  <div className="w-full border-t border-ink/20 pt-2" />
                </div>
              ))}

              {/* 4 empty dashed venture slots */}
              {EMPTY_SLOT_HEIGHTS.map((heightClass, index) => (
                <div
                  key={index}
                  className={[
                    "w-[64px] lg:w-[74px] rounded-[10px] border border-dashed border-line bg-white flex items-center justify-center shrink-0",
                    heightClass,
                  ].join(" ")}
                >
                  <span
                    className="text-[11px] text-secondary/70 whitespace-nowrap"
                    style={{ writingMode: "vertical-rl" }}
                  >
                    {STARTED_NEAR_CAMPUS_COPY.emptyLabel}
                  </span>
                </div>
              ))}

              {/* Tomato "Your venture" book */}
              <button
                type="button"
                onClick={() => scrollToSection("pull-up-a-chair", 900)}
                className="w-[84px] lg:w-[96px] h-[276px] rounded-[10px] border-[1.5px] border-ink bg-tomato flex flex-col justify-between items-center py-3 transition-transform duration-[200ms] ease-in-out hover:-translate-y-3 focus-visible:-translate-y-3 cursor-pointer shrink-0"
              >
                <div className="w-11 h-11 rounded-[10px] border-[1.5px] border-ink bg-white flex items-center justify-center text-[24px] leading-none font-medium text-ink">
                  +
                </div>

                <div className="flex-1 flex items-center justify-center">
                  <span
                    className="font-display font-semibold text-[18px] text-ink leading-none"
                    style={{ writingMode: "vertical-rl" }}
                  >
                    {STARTED_NEAR_CAMPUS_COPY.yourVentureLabel}
                  </span>
                </div>
              </button>

              {/* Character standing next to shelf */}
              <div className="ml-4 shrink-0">
                <img
                  src={sanaUrl}
                  alt=""
                  aria-hidden="true"
                  className="h-[112px] w-auto object-contain"
                />
              </div>
            </div>

            {/* Shelf bar */}
            <div className="relative h-[8px] bg-ink rounded-full">
              <span
                aria-hidden="true"
                className="absolute left-12 top-full w-3 h-2.5 bg-ink"
                style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              />
              <span
                aria-hidden="true"
                className="absolute right-24 top-full w-3 h-2.5 bg-ink"
                style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              />
            </div>
          </div>
        </div>

        <p className="mt-6 text-[12px] text-secondary">
          {STARTED_NEAR_CAMPUS_COPY.footnote}
        </p>
      </div>
    </section>
  );
}
