import type { CSSProperties, RefObject } from "react";

export interface StageCharacterRefs {
  root?: RefObject<HTMLDivElement | null>;
  leftLeg?: RefObject<SVGGElement | null>;
  rightLeg?: RefObject<SVGGElement | null>;
  restingArm?: RefObject<SVGGElement | null>;
  extendedArm?: RefObject<SVGGElement | null>;
  bulb?: RefObject<SVGPathElement | null>;
}

interface AnimatedSvgProps {
  className?: string;
  style?: CSSProperties;
  bulbRef?: RefObject<SVGPathElement | null>;
}

/**
 * Inline SVG for "You" in the Hero paper pill, with separate #Bulb light path.
 */
export function PaperYouSvg({ className = "", style, bulbRef }: AnimatedSvgProps) {
  return (
    <svg
      viewBox="0 0 86 118"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g>
        <path
          d="M36.2527 93.7178V114.667H41.2142M49.7481 93.7178V114.667H54.7096"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M24.2563 22.0512H38.5015C69.8782 22.0512 69.8782 95.923 38.5015 95.923H24.2563V22.0512Z"
          fill="white"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M40.0018 49.2736C42.2792 49.2736 44.1254 47.0078 44.1254 44.2128C44.1254 41.4178 42.2792 39.152 40.0018 39.152C37.7244 39.152 35.8782 41.4178 35.8782 44.2128C35.8782 47.0078 37.7244 49.2736 40.0018 49.2736Z"
          fill="white"
          strokeWidth="1.37821"
          stroke="#141414"
        />
        <path
          d="M41.6503 46.9384C42.8511 46.9384 43.8246 45.9649 43.8246 44.7641C43.8246 43.5633 42.8511 42.5898 41.6503 42.5898C40.4495 42.5898 39.4761 43.5633 39.4761 44.7641C39.4761 45.9649 40.4495 46.9384 41.6503 46.9384Z"
          fill="#141414"
        />
        <path
          d="M51.2472 49.2736C53.5246 49.2736 55.3708 47.0078 55.3708 44.2128C55.3708 41.4178 53.5246 39.152 51.2472 39.152C48.9698 39.152 47.1237 41.4178 47.1237 44.2128C47.1237 47.0078 48.9698 49.2736 51.2472 49.2736Z"
          fill="white"
          strokeWidth="1.37821"
          stroke="#141414"
        />
        <path
          d="M52.8974 46.9384C54.0982 46.9384 55.0717 45.9649 55.0717 44.7641C55.0717 43.5633 54.0982 42.5898 52.8974 42.5898C51.6966 42.5898 50.7231 43.5633 50.7231 44.7641C50.7231 45.9649 51.6966 46.9384 52.8974 46.9384Z"
          fill="#141414"
        />
        <path
          d="M41.8746 53.0223C44.3738 56.0213 46.8729 56.0213 49.3721 53.0223"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M24.256 64.8968C19.1107 67.837 17.2731 72.9823 18.7432 80.3327"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M54.0255 64.8968C54.7606 75.1874 56.9657 79.2302 60.6409 77.025"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M65.0517 74.2687C70.2276 74.2687 74.4235 70.0728 74.4235 64.8969C74.4235 59.721 70.2276 55.5251 65.0517 55.5251C59.8758 55.5251 55.6799 59.721 55.6799 64.8969C55.6799 70.0728 59.8758 74.2687 65.0517 74.2687Z"
          fill="white"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          ref={bulbRef}
          d="M65.0517 74.2687C70.2276 74.2687 74.4235 70.0728 74.4235 64.8969C74.4235 59.721 70.2276 55.5251 65.0517 55.5251C59.8758 55.5251 55.6799 59.721 55.6799 64.8969C55.6799 70.0728 59.8758 74.2687 65.0517 74.2687Z"
          fill="#F25C3B"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M60.6401 73.7174H69.4606V79.7815H60.6401V73.7174Z"
          fill="white"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M62.2946 62.6918L65.051 66.5508M65.051 66.5508L67.8074 62.6918M65.051 66.5508V73.7175"
          strokeWidth="1.65385"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
      </g>
    </svg>
  );
}

/**
 * Paper plane extracted directly from panorama.svg (M820 90L866 74L844 114L838 98L820 90Z),
 * normalized to (0,0)-(46,40) with its center at (23,20).
 */
export function PaperPlaneSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      width="38"
      height="34"
      viewBox="-2 -2 50 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 16L46 0L24 40L18 24L0 16Z"
        fill="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#141414"
      />
      <path
        d="M18 24L46 0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#141414"
      />
    </svg>
  );
}

/**
 * Stage character: Meera at the hostel (with resting arm + extended waving arm).
 */
export function MeeraStageSvg({
  restingArm,
  extendedArm,
  className = "",
}: {
  restingArm?: RefObject<SVGGElement | null>;
  extendedArm?: RefObject<SVGGElement | null>;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 139 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Meera at the hostel"
    >
      <g>
        <path
          d="M58.3852 150.935V184.673H50.3945M80.1198 150.935V184.673H72.1291"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M39.0664 154.486V65.701C39.0664 57.6949 42.2468 50.0167 47.9079 44.3556C53.5691 38.6944 61.2473 35.514 69.2533 35.514C77.2594 35.514 84.9376 38.6944 90.5987 44.3556C96.2598 50.0167 99.4402 57.6949 99.4402 65.701V154.486H39.0664Z"
          fill="white"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M55.9692 79.3561C59.637 79.3561 62.6104 75.707 62.6104 71.2056C62.6104 66.7043 59.637 63.0552 55.9692 63.0552C52.3015 63.0552 49.3281 66.7043 49.3281 71.2056C49.3281 75.707 52.3015 79.3561 55.9692 79.3561Z"
          fill="white"
          strokeWidth="2.21963"
          stroke="#141414"
        />
        <path
          d="M53.3122 75.595C55.2462 75.595 56.8139 74.0273 56.8139 72.0934C56.8139 70.1594 55.2462 68.5917 53.3122 68.5917C51.3783 68.5917 49.8105 70.1594 49.8105 72.0934C49.8105 74.0273 51.3783 75.595 53.3122 75.595Z"
          fill="#141414"
        />
        <path
          d="M74.0845 79.3561C77.7523 79.3561 80.7256 75.707 80.7256 71.2056C80.7256 66.7043 77.7523 63.0552 74.0845 63.0552C70.4167 63.0552 67.4434 66.7043 67.4434 71.2056C67.4434 75.707 70.4167 79.3561 74.0845 79.3561Z"
          fill="white"
          strokeWidth="2.21963"
          stroke="#141414"
        />
        <path
          d="M71.4275 75.595C73.3614 75.595 74.9291 74.0273 74.9291 72.0934C74.9291 70.1594 73.3614 68.5917 71.4275 68.5917C69.4935 68.5917 67.9258 70.1594 67.9258 72.0934C67.9258 74.0273 69.4935 75.595 71.4275 75.595Z"
          fill="#141414"
        />
        <path
          d="M58.9883 85.3934C63.0132 90.2233 67.0381 90.2233 71.063 85.3934"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        {/* Resting right arm */}
        <g ref={restingArm} className="hero-char-rest-arm">
          <path
            d="M99.4375 104.518C107.724 109.253 110.684 117.54 108.316 129.378"
            strokeWidth="2.66355"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        {/* Raised waving right arm */}
        <g
          ref={extendedArm}
          className="hero-char-wave-arm"
          style={{ opacity: 0, transformOrigin: "99px 104px" }}
        >
          <path
            d="M99.4375 104.518C108 98 114 87 115 74"
            strokeWidth="2.66355"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        <path
          d="M51.494 104.518C50.3102 121.091 46.7588 127.602 40.8398 124.05"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M28.4102 95.6392H39.0644V125.826L33.7373 136.48L28.4102 125.826V95.6392Z"
          fill="white"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M28.4102 103.63H39.0644"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <circle cx="54.6437" cy="70.4827" r="1.19057" fill="white" />
        <circle cx="72.757" cy="70.4827" r="1.19057" fill="white" />
        <ellipse cx="51.055" cy="85.2002" rx="4.11749" ry="2.25798" fill="#F25C3B" />
        <ellipse cx="78.9964" cy="85.2002" rx="4.11749" ry="2.25798" fill="#F25C3B" />
        <path
          d="M49.1816 184.673C49.1816 182.208 51.1797 180.21 53.6445 180.21H54.8254C57.2901 180.21 59.2882 182.208 59.2882 184.673C59.2882 185.289 58.7887 185.789 58.1725 185.789H50.2973C49.6812 185.789 49.1816 185.289 49.1816 184.673Z"
          fill="#141414"
        />
        <path
          d="M71.2246 184.673C71.2246 182.208 73.2227 180.21 75.6874 180.21H76.8684C79.3331 180.21 81.3312 182.208 81.3312 184.673C81.3312 185.289 80.8317 185.789 80.2155 185.789H72.3403C71.7241 185.789 71.2246 185.289 71.2246 184.673Z"
          fill="#141414"
        />
      </g>
    </svg>
  );
}

/**
 * Stage character: Riya at the library (with resting arm + extended waving arm).
 */
export function RiyaStageSvg({
  restingArm,
  extendedArm,
  className = "",
}: {
  restingArm?: RefObject<SVGGElement | null>;
  extendedArm?: RefObject<SVGGElement | null>;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 174 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Riya at the library"
    >
      <g>
        <path
          d="M76.8567 149.859V181.972H64.8145M97.0877 149.859V181.972H85.0454"
          strokeWidth="4.01408"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M80.2815 53.5211H93.6618C107.934 53.5211 115.07 60.6573 115.07 74.9296V133.803C115.07 148.075 107.934 155.211 93.6618 155.211H80.2815C66.0092 155.211 58.873 148.075 58.873 133.803V74.9296C58.873 60.6573 66.0092 53.5211 80.2815 53.5211Z"
          fill="white"
          strokeWidth="4.01408"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M74.6094 91.6146C78.0235 91.6146 80.7911 88.218 80.7911 84.028C80.7911 79.838 78.0235 76.4414 74.6094 76.4414C71.1954 76.4414 68.4277 79.838 68.4277 84.028C68.4277 88.218 71.1954 91.6146 74.6094 91.6146Z"
          fill="white"
          strokeWidth="3.34507"
          stroke="#141414"
        />
        <path
          d="M72.1364 88.6253C73.9365 88.6253 75.3958 87.166 75.3958 85.3659C75.3958 83.5657 73.9365 82.1064 72.1364 82.1064C70.3362 82.1064 68.877 83.5657 68.877 85.3659C68.877 87.166 70.3362 88.6253 72.1364 88.6253Z"
          fill="#141414"
        />
        <path
          d="M91.4688 91.6146C94.8829 91.6146 97.6505 88.218 97.6505 84.028C97.6505 79.838 94.8829 76.4414 91.4688 76.4414C88.0547 76.4414 85.2871 79.838 85.2871 84.028C85.2871 88.218 88.0547 91.6146 91.4688 91.6146Z"
          fill="white"
          strokeWidth="3.34507"
          stroke="#141414"
        />
        <path
          d="M88.9958 88.6253C90.7959 88.6253 92.2552 87.166 92.2552 85.3659C92.2552 83.5657 90.7959 82.1064 88.9958 82.1064C87.1956 82.1064 85.7363 83.5657 85.7363 85.3659C85.7363 87.166 87.1956 88.6253 88.9958 88.6253Z"
          fill="#141414"
        />
        <path
          d="M77.416 97.2344C81.1625 101.73 84.909 101.73 88.6555 97.2344"
          strokeWidth="4.01408"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        {/* Resting right arm */}
        <g ref={restingArm} className="hero-char-rest-arm">
          <path
            d="M115.072 112.501C127.561 119.638 132.021 132.126 128.453 149.966"
            strokeWidth="4.01408"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        {/* Raised waving right arm */}
        <g
          ref={extendedArm}
          className="hero-char-wave-arm"
          style={{ opacity: 0, transformOrigin: "115px 112px" }}
        >
          <path
            d="M115.072 112.501C127 104 134 91 135 76"
            strokeWidth="4.01408"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        <path
          d="M77.6052 112.501C75.8211 137.478 70.469 147.29 61.5488 141.938"
          strokeWidth="4.01408"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M32.1133 105.811H69.5781V153.98H32.1133V105.811Z"
          fill="white"
          strokeWidth="4.01408"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M41.4785 119.192H60.2109M41.4785 131.234H60.2109M41.4785 143.276H52.1827"
          strokeWidth="4.01408"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <circle cx="73.3738" cy="83.8665" r="1.10821" fill="white" />
        <circle cx="90.2352" cy="83.8665" r="1.10821" fill="white" />
        <ellipse cx="70.0338" cy="97.0545" rx="3.83265" ry="2.10178" fill="#F25C3B" />
        <ellipse cx="96.0416" cy="97.0545" rx="3.83265" ry="2.10178" fill="#F25C3B" />
        <path
          d="M63.4961 181.972C63.4961 179.678 65.3559 177.818 67.6502 177.818H70.3149C72.6091 177.818 74.469 179.678 74.469 181.972C74.469 182.545 74.004 183.01 73.4305 183.01H64.5346C63.9611 183.01 63.4961 182.545 63.4961 181.972Z"
          fill="#141414"
        />
        <path
          d="M87.4316 181.972C87.4316 179.678 89.2915 177.818 91.5857 177.818H94.2504C96.5447 177.818 98.4045 179.678 98.4045 181.972C98.4045 182.545 97.9396 183.01 97.366 183.01H88.4702C87.8966 183.01 87.4316 182.545 87.4316 181.972Z"
          fill="#141414"
        />
      </g>
    </svg>
  );
}

/**
 * Stage character: Farhan at the canteen (separate legs, resting arm, extended arm, bulb).
 */
export function FarhanStageSvg({
  leftLeg,
  rightLeg,
  restingArm,
  extendedArm,
  bulb,
  className = "",
}: StageCharacterRefs & { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Farhan at the canteen"
    >
      <g>
        {/* Left leg */}
        <g ref={leftLeg} style={{ transformOrigin: "69.5px 150.6px" }}>
          <path
            d="M69.5108 150.61V183.049H59.084"
            strokeWidth="3.47561"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
          <path
            d="M57.8105 183.049C57.8105 180.684 59.7276 178.767 62.0925 178.767H64.164C66.5288 178.767 68.4459 180.684 68.4459 183.049C68.4459 183.64 67.9666 184.119 67.3754 184.119H58.881C58.2898 184.119 57.8105 183.64 57.8105 183.049Z"
            fill="#141414"
          />
        </g>
        {/* Right leg */}
        <g ref={rightLeg} style={{ transformOrigin: "90.3px 150.6px" }}>
          <path
            d="M90.3645 150.61V183.049H79.9376"
            strokeWidth="3.47561"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
          <path
            d="M81.0078 183.049C81.0078 180.684 82.9249 178.767 85.2898 178.767H87.3612C89.7261 178.767 91.6432 180.684 91.6432 183.049C91.6432 183.64 91.1639 184.119 90.5727 184.119H82.0783C81.4871 184.119 81.0078 183.64 81.0078 183.049Z"
            fill="#141414"
          />
        </g>
        {/* Body & face */}
        <path
          d="M50.9746 46.3414H72.9868C121.472 46.3414 121.472 155.244 72.9868 155.244H50.9746V46.3414Z"
          fill="white"
          strokeWidth="3.47561"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M67.1942 86.8325C70.7133 86.8325 73.5662 83.3313 73.5662 79.0124C73.5662 74.6934 70.7133 71.1923 67.1942 71.1923C63.6751 71.1923 60.8223 74.6934 60.8223 79.0124C60.8223 83.3313 63.6751 86.8325 67.1942 86.8325Z"
          fill="white"
          strokeWidth="2.89634"
          stroke="#141414"
        />
        <path
          d="M64.6469 83.5303C66.5024 83.5303 68.0066 82.0261 68.0066 80.1705C68.0066 78.315 66.5024 76.8108 64.6469 76.8108C62.7913 76.8108 61.2871 78.315 61.2871 80.1705C61.2871 82.0261 62.7913 83.5303 64.6469 83.5303Z"
          fill="#141414"
        />
        <path
          d="M84.5731 86.8325C88.0923 86.8325 90.9451 83.3313 90.9451 79.0124C90.9451 74.6934 88.0923 71.1923 84.5731 71.1923C81.054 71.1923 78.2012 74.6934 78.2012 79.0124C78.2012 83.3313 81.054 86.8325 84.5731 86.8325Z"
          fill="white"
          strokeWidth="2.89634"
          stroke="#141414"
        />
        <path
          d="M82.0238 83.5303C83.8794 83.5303 85.3836 82.0261 85.3836 80.1705C85.3836 78.315 83.8794 76.8108 82.0238 76.8108C80.1683 76.8108 78.6641 78.315 78.6641 80.1705C78.6641 82.0261 80.1683 83.5303 82.0238 83.5303Z"
          fill="#141414"
        />
        <path
          d="M70.0918 92.6252C73.9536 97.2594 77.8154 97.2594 81.6772 92.6252"
          strokeWidth="3.47561"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        {/* Resting right arm */}
        <g ref={restingArm} className="hero-char-rest-arm">
          <path
            d="M108.902 109.505C119.715 115.684 123.577 126.497 120.488 141.944"
            strokeWidth="3.47561"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        {/* Extended right arm (for catching plane & handshake) */}
        <g
          ref={extendedArm}
          className="hero-char-wave-arm"
          style={{ opacity: 0, transformOrigin: "108.9px 109.5px" }}
        >
          <path
            d="M108.902 109.505C122 106 132 103 142 105"
            strokeWidth="3.47561"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        {/* Left arm + bulb */}
        <path
          d="M67.1935 109.505C65.6487 131.131 61.0146 139.627 53.291 134.993"
          strokeWidth="3.47561"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M44.0234 125.724V148.895"
          strokeWidth="3.47561"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M44.0232 129.2C51.0615 129.2 56.7671 123.494 56.7671 116.456C56.7671 109.418 51.0615 103.712 44.0232 103.712C36.9849 103.712 31.2793 109.418 31.2793 116.456C31.2793 123.494 36.9849 129.2 44.0232 129.2Z"
          fill="white"
          strokeWidth="3.47561"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          ref={bulb}
          d="M44.0232 129.2C51.0615 129.2 56.7671 123.494 56.7671 116.456C56.7671 109.418 51.0615 103.712 44.0232 103.712C36.9849 103.712 31.2793 109.418 31.2793 116.456C31.2793 123.494 36.9849 129.2 44.0232 129.2Z"
          fill="#F25C3B"
          strokeWidth="3.47561"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
          style={{ opacity: 0 }}
        />
        <circle cx="65.9236" cy="78.625" r="1.14232" fill="white" />
        <circle cx="83.3005" cy="78.625" r="1.14232" fill="white" />
        <ellipse cx="62.4799" cy="92.4399" rx="3.95061" ry="2.16646" fill="#F25C3B" />
        <ellipse cx="89.2865" cy="92.4399" rx="3.95061" ry="2.16646" fill="#F25C3B" />
      </g>
    </svg>
  );
}

/**
 * Stage character: You at the gate (flipped horizontally so You faces Farhan for the handshake).
 */
export function YouStageSvg({
  leftLeg,
  rightLeg,
  restingArm,
  extendedArm,
  bulb,
  className = "",
}: StageCharacterRefs & { className?: string }) {
  return (
    <svg
      viewBox="0 0 139 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: "scaleX(-1)" }}
      role="img"
      aria-label="You at the gate"
    >
      <g>
        {/* Left leg */}
        <g ref={leftLeg} style={{ transformOrigin: "58.4px 150.9px" }}>
          <path
            d="M58.3848 150.935V184.673H66.3754"
            strokeWidth="2.66355"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
          <path
            d="M57.1738 184.673C57.1738 182.208 59.1719 180.21 61.6367 180.21H62.8176C65.2823 180.21 67.2804 182.208 67.2804 184.673C67.2804 185.289 66.7809 185.789 66.1647 185.789H58.2895C57.6733 185.789 57.1738 185.289 57.1738 184.673Z"
            fill="#141414"
          />
        </g>
        {/* Right leg */}
        <g ref={rightLeg} style={{ transformOrigin: "80.1px 150.9px" }}>
          <path
            d="M80.1193 150.935V184.673H88.11"
            strokeWidth="2.66355"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
          <path
            d="M79.2168 184.673C79.2168 182.208 81.2149 180.21 83.6796 180.21H84.8605C87.3253 180.21 89.3234 182.208 89.3234 184.673C89.3234 185.289 88.8239 185.789 88.2077 185.789H80.3325C79.7163 185.789 79.2168 185.289 79.2168 184.673Z"
            fill="#141414"
          />
        </g>
        {/* Body & face */}
        <path
          d="M39.0664 35.514H62.0085C112.541 35.514 112.541 154.486 62.0085 154.486H39.0664V35.514Z"
          fill="white"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M64.4224 79.3561C68.0902 79.3561 71.0635 75.707 71.0635 71.2056C71.0635 66.7043 68.0902 63.0552 64.4224 63.0552C60.7546 63.0552 57.7812 66.7043 57.7812 71.2056C57.7812 75.707 60.7546 79.3561 64.4224 79.3561Z"
          fill="white"
          strokeWidth="2.21963"
          stroke="#141414"
        />
        <path
          d="M67.0779 75.595C69.0118 75.595 70.5795 74.0273 70.5795 72.0934C70.5795 70.1594 69.0118 68.5917 67.0779 68.5917C65.1439 68.5917 63.5762 70.1594 63.5762 72.0934C63.5762 74.0273 65.1439 75.595 67.0779 75.595Z"
          fill="#141414"
        />
        <path
          d="M82.5356 79.3561C86.2034 79.3561 89.1768 75.707 89.1768 71.2056C89.1768 66.7043 86.2034 63.0552 82.5356 63.0552C78.8679 63.0552 75.8945 66.7043 75.8945 71.2056C75.8945 75.707 78.8679 79.3561 82.5356 79.3561Z"
          fill="white"
          strokeWidth="2.21963"
          stroke="#141414"
        />
        <path
          d="M85.1911 75.595C87.1251 75.595 88.6928 74.0273 88.6928 72.0934C88.6928 70.1594 87.1251 68.5917 85.1911 68.5917C83.2572 68.5917 81.6895 70.1594 81.6895 72.0934C81.6895 74.0273 83.2572 75.595 85.1911 75.595Z"
          fill="#141414"
        />
        <path
          d="M67.4434 85.3934C71.4683 90.2233 75.4932 90.2233 79.5181 85.3934"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M39.0661 104.518C30.7795 109.253 27.82 117.54 30.1876 129.378"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        {/* Resting right arm holding bulb */}
        <g ref={restingArm} className="hero-char-rest-arm">
          <path
            d="M87.0098 104.518C88.1936 121.091 91.745 127.602 97.664 124.05"
            strokeWidth="2.66355"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        {/* Extended arm (releasing plane & handshake) */}
        <g
          ref={extendedArm}
          className="hero-char-wave-arm"
          style={{ opacity: 0, transformOrigin: "87px 104.5px" }}
        >
          <path
            d="M87.0098 104.518C101 101 113 99 124 103"
            strokeWidth="2.66355"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#141414"
          />
        </g>
        {/* Bulb */}
        <path
          d="M104.767 119.611C113.103 119.611 119.861 112.854 119.861 104.518C119.861 96.1819 113.103 89.4243 104.767 89.4243C96.4314 89.4243 89.6738 96.1819 89.6738 104.518C89.6738 112.854 96.4314 119.611 104.767 119.611Z"
          fill="white"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          ref={bulb}
          d="M104.767 119.611C113.103 119.611 119.861 112.854 119.861 104.518C119.861 96.1819 113.103 89.4243 104.767 89.4243C96.4314 89.4243 89.6738 96.1819 89.6738 104.518C89.6738 112.854 96.4314 119.611 104.767 119.611Z"
          fill="#F25C3B"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
          style={{ opacity: 0 }}
        />
        <path
          d="M97.6641 118.723H111.87V128.49H97.6641V118.723Z"
          fill="white"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <path
          d="M100.326 100.966L104.765 107.181M104.765 107.181L109.205 100.966M104.765 107.181V118.723"
          strokeWidth="2.66355"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#141414"
        />
        <circle cx="68.4074" cy="70.4827" r="1.19057" fill="white" />
        <circle cx="86.5226" cy="70.4827" r="1.19057" fill="white" />
        <ellipse cx="59.5062" cy="85.2002" rx="4.1175" ry="2.25798" fill="#F25C3B" />
        <ellipse cx="87.4495" cy="85.2002" rx="4.1175" ry="2.25798" fill="#F25C3B" />
      </g>
    </svg>
  );
}
