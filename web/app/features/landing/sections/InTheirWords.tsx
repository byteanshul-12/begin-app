import { IN_THEIR_WORDS_COPY } from "~/features/landing/copy";
import { Avatar } from "~/components/ui";

export function InTheirWords() {
  return (
    <section id="in-their-words" className="bg-white py-9 sm:py-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[720px]">
          <h2 className="type-section text-ink">
            {IN_THEIR_WORDS_COPY.heading}
          </h2>
          <p className="mt-2 text-[13px] text-secondary">
            {IN_THEIR_WORDS_COPY.subtext}
          </p>
        </div>

        <div className="mt-8 sm:mt-10 text-[24px] sm:text-[32px] lg:text-[36px] leading-[1.45] tracking-[-0.02em] text-ink font-normal max-w-[1040px]">
          {IN_THEIR_WORDS_COPY.quotes.map((quote) => (
            <span key={quote.tag} className="inline">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 mr-2.5 align-middle text-[13px] font-normal tracking-normal text-ink">
                <Avatar size="sm" className="w-6 h-6" />
                <span>{quote.tag}</span>
              </span>
              <span>{quote.before}</span>
              <span className="text-tomato font-medium">{quote.highlight}</span>
              <span>{quote.after} </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
