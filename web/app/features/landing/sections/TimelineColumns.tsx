import { TIMELINE_COLUMNS_COPY } from "~/features/landing/copy";

export function TimelineColumns() {
  return (
    <section id="after-you-join" className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="text-[12px] text-secondary pb-3 border-b border-line">
          {TIMELINE_COLUMNS_COPY.eyebrow}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {TIMELINE_COLUMNS_COPY.columns.map((col) => (
            <div key={col.title}>
              <h3 className="type-heading text-ink">{col.title}</h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-secondary">
                {col.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
