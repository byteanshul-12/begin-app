import { CLOSING_PANORAMA_COPY } from "~/features/landing/copy";
import { Button } from "~/components/ui";
import { useLandingStore } from "~/stores/landingStore";
import { scrollToSection } from "~/components/motion/scrollToSection";
import hostelPlaceUrl from "~/assets/spots/hostel-place.svg";
import hostelPersonUrl from "~/assets/spots/hostel-person.svg";
import libraryPlaceUrl from "~/assets/spots/library-place.svg";
import libraryPersonUrl from "~/assets/spots/library-person.svg";
import canteenPlaceUrl from "~/assets/spots/canteen-place.svg";
import canteenPersonUrl from "~/assets/spots/canteen-person.svg";
import labPlaceUrl from "~/assets/spots/lab-place.svg";
import labPersonUrl from "~/assets/spots/lab-person.svg";
import gatePlaceUrl from "~/assets/spots/gate-place.svg";
import gatePersonUrl from "~/assets/spots/gate-person.svg";

const SPOT_ASSETS: Record<
  string,
  { place: string; person: string; personPos: string }
> = {
  hostel: {
    place: hostelPlaceUrl,
    person: hostelPersonUrl,
    personPos: "right-3 sm:right-4 bottom-0 h-[82px] sm:h-[104px]",
  },
  library: {
    place: libraryPlaceUrl,
    person: libraryPersonUrl,
    personPos: "right-3 sm:right-5 bottom-0 h-[76px] sm:h-[96px]",
  },
  canteen: {
    place: canteenPlaceUrl,
    person: canteenPersonUrl,
    personPos: "left-[28%] bottom-0 h-[78px] sm:h-[98px]",
  },
  lab: {
    place: labPlaceUrl,
    person: labPersonUrl,
    personPos: "left-[24%] bottom-0 h-[80px] sm:h-[100px]",
  },
  gate: {
    place: gatePlaceUrl,
    person: gatePersonUrl,
    personPos: "right-0 bottom-0 h-[84px] sm:h-[108px]",
  },
};

export function ClosingPanorama() {
  const hoveredSpot = useLandingStore((s) => s.hoveredCampusSpot);
  const setHoveredSpot = useLandingStore((s) => s.setHoveredCampusSpot);

  return (
    <section id="closing-panorama" className="bg-white pt-9 sm:pt-12">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left CTA block */}
          <div className="lg:col-span-5">
            <h2 className="type-display text-[44px] leading-[46px] sm:text-[56px] sm:leading-[58px] text-ink">
              {CLOSING_PANORAMA_COPY.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-secondary">
              {CLOSING_PANORAMA_COPY.lead}
              <br />
              {CLOSING_PANORAMA_COPY.sublead}
            </p>
            <div className="mt-6">
              <Button
                variant="primary"
                size="md"
                onClick={() => scrollToSection("pull-up-a-chair", 900)}
              >
                {CLOSING_PANORAMA_COPY.cta}
              </Button>
            </div>
          </div>

          {/* Right 3 link columns */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-6 sm:gap-10 lg:pt-2">
            {CLOSING_PANORAMA_COPY.linkColumns.map((col) => (
              <div key={col.heading}>
                <div className="text-[13px] font-semibold text-ink">
                  {col.heading}
                </div>
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={`#${link.target}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(link.target, 900);
                        }}
                        className="text-[13px] text-secondary hover:text-ink transition-colors duration-[200ms]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campus spots panorama */}
      <div className="mt-12 sm:mt-16 overflow-x-auto">
        <div className="mx-auto max-w-[1440px] min-w-[780px] lg:min-w-0 px-5 sm:px-8">
          <div className="grid grid-cols-5 gap-4 items-end border-b-2 border-ink">
            {CLOSING_PANORAMA_COPY.spots.map((spot) => {
              const asset = SPOT_ASSETS[spot.id];
              const isHovered = hoveredSpot === spot.id;

              return (
                <button
                  key={spot.id}
                  type="button"
                  onMouseEnter={() => setHoveredSpot(spot.id)}
                  onMouseLeave={() => setHoveredSpot(null)}
                  onFocus={() => setHoveredSpot(spot.id)}
                  onBlur={() => setHoveredSpot(null)}
                  onClick={() =>
                    setHoveredSpot(isHovered ? null : spot.id)
                  }
                  aria-label={spot.label}
                  className="relative flex flex-col items-center justify-end pt-14 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {isHovered ? (
                    <div
                      role="status"
                      className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-[200px] rounded-[10px] border border-ink bg-white px-3 py-2 text-[12px] leading-snug text-ink shadow-[0_4px_12px_rgba(20,20,20,0.08)]"
                    >
                      {spot.need}
                    </div>
                  ) : null}

                  <div className="relative w-full h-[180px] sm:h-[210px] flex items-end justify-center">
                    <img
                      src={asset.place}
                      alt=""
                      aria-hidden="true"
                      className="max-h-full w-auto object-contain object-bottom"
                    />
                    <img
                      src={asset.person}
                      alt={spot.label}
                      className={[
                        "absolute w-auto object-contain transition-transform duration-[200ms]",
                        asset.personPos,
                        isHovered ? "-translate-y-1.5" : "",
                      ].join(" ")}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-5 gap-4 py-3 text-center">
            {CLOSING_PANORAMA_COPY.spots.map((spot) => (
              <div key={spot.id} className="text-[12px] text-secondary">
                {spot.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
