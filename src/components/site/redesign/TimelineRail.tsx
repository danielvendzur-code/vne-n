import { useEffect, useRef } from "react";

/** Follow the section through the middle of the viewport, including reverse scroll. */
export function TimelineRail({ journey = false }: { journey?: boolean }) {
  const rail = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = rail.current;
    const steps = element?.parentElement;
    if (!element || !steps) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = steps.getBoundingClientRect();
      const horizontal = journey && window.matchMedia("(min-width:701px)").matches;
      const progress = horizontal
        ? (innerHeight * 0.85 - rect.top) / (rect.height + innerHeight * 0.2)
        : (innerHeight * 0.52 - rect.top) / rect.height;
      element.style.setProperty("--progress", String(Math.max(0, Math.min(1, progress))));
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(update);
    observer.observe(steps);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [journey]);
  return (
    <span
      ref={rail}
      aria-hidden="true"
      className={journey ? "timeline-rail journey-rail" : "timeline-rail"}
    >
      <i />
    </span>
  );
}
