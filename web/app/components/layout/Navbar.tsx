import { useState } from "react";
import markUrl from "~/assets/logo/mark.svg";
import { Button } from "~/components/ui";
import { scrollToSection } from "~/components/motion/scrollToSection";

const NAV_LINKS = [
  { label: "How it works", target: "how-it-works" },
  { label: "Trust", target: "trust" },
  { label: "Ventures", target: "ventures" },
  { label: "Questions", target: "questions" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    scrollToSection(target, 900);
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-[820px] pointer-events-auto">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-4 rounded-[14px] border border-line bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-[0_2px_12px_rgba(20,20,20,0.04)]"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("top");
            }}
            className="inline-flex items-center gap-2 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-[6px]"
          >
            <img
              src={markUrl}
              alt=""
              aria-hidden="true"
              className="w-[22px] h-[25px] object-contain"
            />
            <span className="font-display font-semibold text-[21px] leading-none tracking-[-0.03em] text-ink">
              begin
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.target);
                }}
                className="text-[14px] text-secondary hover:text-ink transition-colors duration-[200ms]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleNavClick("pull-up-a-chair")}
            >
              Log in
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleNavClick("pull-up-a-chair")}
            >
              Join begin
            </Button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleNavClick("pull-up-a-chair")}
            >
              Join begin
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="w-9 h-9 inline-flex items-center justify-center rounded-[8px] border border-line text-ink hover:border-ink cursor-pointer"
            >
              {mobileOpen ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {mobileOpen ? (
          <div
            id="mobile-nav-menu"
            className="mt-2 rounded-[14px] border border-line bg-white p-4 shadow-[0_8px_24px_rgba(20,20,20,0.08)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.target);
                  }}
                  className="px-3 py-2.5 rounded-[8px] text-[15px] font-medium text-ink hover:bg-paper"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-line flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => handleNavClick("pull-up-a-chair")}
              >
                Log in
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={() => handleNavClick("pull-up-a-chair")}
              >
                Join begin
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
