import { useEffect } from "react";

// Page-wide pointer effects, with one listener each (styles in src/styles.css):
// - .fx-card tilts toward the mouse; .fx-card and .fx-spot get a light that follows it
// - .cursor-ring trails the mouse on desktop and grows over anything clickable
// - .btn-shine gets a ripple where it is pressed (mouse or touch)
export function useCardFx() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const ring = document.querySelector<HTMLElement>(".cursor-ring");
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
      const el = e.target instanceof Element ? e.target : null;
      if (ring && !reduceMotion) {
        ring.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        ring.classList.add("is-on");
        ring.classList.toggle(
          "is-active",
          Boolean(el?.closest("a, button, input, [role='radio']")),
        );
      }
      const target = el?.closest<HTMLElement>(".fx-card, .fx-spot") ?? null;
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
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onDown = (e: PointerEvent) => {
      const host =
        e.target instanceof Element ? e.target.closest<HTMLElement>(".btn-shine") : null;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const dot = document.createElement("span");
      dot.className = "fx-ripple-dot";
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - rect.left - size / 2}px`;
      dot.style.top = `${e.clientY - rect.top - size / 2}px`;
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
      host.appendChild(dot);
    };

    if (finePointer) document.addEventListener("pointermove", onMove, { passive: true });
    if (!reduceMotion) document.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(frame);
      if (current) reset(current);
    };
  }, []);
}
