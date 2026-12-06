import markUrl from "~/assets/logo/mark.svg";
import { scrollToSection } from "~/components/motion/scrollToSection";

export function Footer() {
  return (
    <footer className="bg-white border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("top", 900);
            }}
            className="inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-[6px]"
          >
            <img
              src={markUrl}
              alt=""
              aria-hidden="true"
              className="w-[20px] h-[23px] object-contain"
            />
            <span className="font-display font-semibold text-[19px] leading-none tracking-[-0.03em] text-ink">
              begin
            </span>
          </a>
          <span className="text-[13px] text-secondary">
            Find your people. Build your thing.
          </span>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("top", 900)}
          className="text-[13px] font-medium text-ink hover:text-secondary transition-colors duration-[200ms] cursor-pointer"
        >
          Back to top
        </button>
      </div>
    </footer>
  );
}
