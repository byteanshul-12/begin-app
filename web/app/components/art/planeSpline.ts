export interface Point {
  x: number;
  y: number;
}

export interface PlaneSample {
  x: number;
  y: number;
  angle: number;
}

export interface HeroLayoutRects {
  hero: DOMRect;
  headline: DOMRect;
  ctas: DOMRect;
  stage: DOMRect;
  you: DOMRect;
  farhan: DOMRect;
  tab: DOMRect;
}

function catmullRom(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const t2 = t * t;
  const t3 = t2 * t;
  return {
    x:
      0.5 *
      (2 * p1.x +
        (-p0.x + p2.x) * t +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
    y:
      0.5 *
      (2 * p1.y +
        (-p0.y + p2.y) * t +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
  };
}

function easeInOutSine(u: number): number {
  return 0.5 * (1 - Math.cos(Math.PI * u));
}

/**
 * Computes waypoints in hero-local coordinates from real DOM rects so the
 * plane adapts to any viewport width (360..1440), passing behind the headline
 * and avoiding nav, CTA labels, and the bottom tab.
 */
export function computeHeroWaypoints(rects: HeroLayoutRects): Point[] {
  const toLocal = (absX: number, absY: number): Point => ({
    x: absX - rects.hero.left,
    y: absY - rects.hero.top,
  });

  const w = rects.hero.width;
  const marginX = Math.max(20, Math.min(48, w * 0.04));

  const hlTop = rects.headline.top - rects.hero.top;
  const hlBottom = rects.headline.bottom - rects.hero.top;
  const hlMidY = (hlTop + hlBottom) * 0.5;

  // Band between fixed nav (~72px) and headline top
  const navBottom = 74;
  const topBandY = Math.max(navBottom + 10, (navBottom + hlTop) * 0.5);

  // Empty band under CTA buttons and above stage heads
  const ctaBottom = rects.ctas.bottom - rects.hero.top;
  const stageTop = rects.stage.top - rects.hero.top;
  const belowCtaY = Math.min(stageTop - 18, ctaBottom + Math.max(22, (stageTop - ctaBottom) * 0.42));
  const lowPassY = Math.max(ctaBottom + 16, stageTop - 12);

  // You's raised hand (left side of flipped You character on right of stage)
  const startPt = toLocal(
    rects.you.left + rects.you.width * 0.14,
    rects.you.top + rects.you.height * 0.52,
  );

  // Farhan's raised hand (right side of Farhan character)
  const endPt = toLocal(
    rects.farhan.left + rects.farhan.width * 0.86,
    rects.farhan.top + rects.farhan.height * 0.54,
  );

  return [
    startPt,
    { x: w - marginX, y: hlMidY + 24 },
    { x: w * 0.78, y: topBandY },
    { x: w * 0.58, y: hlMidY - 8 },
    { x: w * 0.42, y: topBandY },
    { x: w * 0.25, y: hlMidY - 6 },
    { x: marginX + 10, y: topBandY + 4 },
    { x: w * 0.5, y: hlMidY + 10 },
    { x: w - marginX, y: belowCtaY },
    { x: w * 0.46, y: belowCtaY + 8 },
    { x: marginX, y: lowPassY },
    { x: w * 0.34, y: lowPassY - 10 },
    endPt,
  ];
}

/**
 * Samples a Catmull-Rom spline through waypoints with sine ease-in-out
 * spacing and unwrapped tangent angles so the plane never spins 360deg.
 */
export function buildCatmullRomSamples(
  waypoints: Point[],
  numSamples = 140,
): PlaneSample[] {
  if (waypoints.length < 2) return [];

  const padded = [
    waypoints[0],
    ...waypoints,
    waypoints[waypoints.length - 1],
  ];
  const segments = padded.length - 3;

  // Build dense uniform lookup table first, then re-sample with sine ease-in-out
  const denseCount = 400;
  const dense: Point[] = [];
  for (let i = 0; i <= denseCount; i++) {
    const u = (i / denseCount) * segments;
    const seg = Math.min(segments - 1, Math.floor(u));
    const localT = u - seg;
    dense.push(
      catmullRom(
        padded[seg],
        padded[seg + 1],
        padded[seg + 2],
        padded[seg + 3],
        localT,
      ),
    );
  }

  // Arc-length table
  const arcLen: number[] = [0];
  for (let i = 1; i < dense.length; i++) {
    const dx = dense[i].x - dense[i - 1].x;
    const dy = dense[i].y - dense[i - 1].y;
    arcLen.push(arcLen[i - 1] + Math.hypot(dx, dy));
  }
  const totalLen = arcLen[arcLen.length - 1] || 1;

  const sampleAtArc = (targetLen: number): Point => {
    let lo = 0;
    let hi = arcLen.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arcLen[mid] < targetLen) lo = mid + 1;
      else hi = mid;
    }
    const idx = Math.max(1, lo);
    const segLen = arcLen[idx] - arcLen[idx - 1] || 1;
    const alpha = (targetLen - arcLen[idx - 1]) / segLen;
    return {
      x: dense[idx - 1].x + (dense[idx].x - dense[idx - 1].x) * alpha,
      y: dense[idx - 1].y + (dense[idx].y - dense[idx - 1].y) * alpha,
    };
  };

  const rawPoints: Point[] = [];
  for (let i = 0; i <= numSamples; i++) {
    const eased = easeInOutSine(i / numSamples);
    rawPoints.push(sampleAtArc(eased * totalLen));
  }

  // The plane SVG nose points at -19.2deg relative to +X (from (0,16) to (46,0)).
  // Adding +19.2deg aligns the nose with the forward tangent.
  const NOSE_OFFSET_DEG = 19.2;
  const samples: PlaneSample[] = [];
  let prevAngle: number | null = null;

  for (let i = 0; i < rawPoints.length; i++) {
    const prev = rawPoints[Math.max(0, i - 1)];
    const next = rawPoints[Math.min(rawPoints.length - 1, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + NOSE_OFFSET_DEG;

    if (prevAngle !== null) {
      const delta = ((((deg - prevAngle) % 360) + 540) % 360) - 180;
      deg = prevAngle + delta;
    }
    prevAngle = deg;

    samples.push({
      x: rawPoints[i].x,
      y: rawPoints[i].y,
      angle: deg,
    });
  }

  return samples;
}
