import { useEffect } from "react";

// One pointer listener for the whole page: cards with .fx-card tilt toward the mouse and
// cards with .fx-card or .fx-spot get a light that follows it (styles in src/styles.css).
export function useCardFx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current: HTMLElement | null = null;
    let last: PointerEvent | null = null;
    let frame = 0;

    const reset = (el: HTMLElement) => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target =
        e.target instanceof Element ? e.target.closest<HTMLElement>(".fx-card, .fx-spot") : null;
      if (current && current !== target) reset(current);
      current = target;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      target.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
      target.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
      if (!reduceMotion && target.classList.contains("fx-card")) {
        target.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
        target.style.setProperty("--rx", `${((0.5 - y) * 9).toFixed(2)}deg`);
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      if (current) reset(current);
    };
  }, []);
}
