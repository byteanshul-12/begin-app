function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function scrollToSection(targetId: string, duration = 900, offset = 72) {
  if (typeof window === "undefined") return;

  const target =
    targetId === "top"
      ? document.documentElement
      : document.getElementById(targetId);
  if (!target) return;

  const prefersReduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  const startY = window.scrollY;
  const targetY =
    targetId === "top"
      ? 0
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

  if (prefersReduced || duration <= 0) {
    window.scrollTo(0, targetY);
    return;
  }

  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;

  function step(timestamp: number) {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}
