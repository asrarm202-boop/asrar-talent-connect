import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; r: number; c: number };

const COLOR_VARS = ["--cyan", "--primary", "--primary-glow"];
const LINK_DISTANCE = 120;

// Fixed, decorative backdrop: drifting particles on a canvas, glowing orbs, light beams,
// a moving grid and a light that follows the mouse. All colors come from the theme tokens.
export function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let colors: string[] = [];
    let frame = 0;
    const pointer = { x: 0, y: 0, lx: 0, ly: 0, active: false };

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      colors = COLOR_VARS.map((name) => styles.getPropertyValue(name).trim());
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(22, Math.min(70, Math.round((width * height) / 26000)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 0.8 + Math.random() * 1.8,
        c: i % COLOR_VARS.length,
      }));
    };

    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 150 && dist > 0.01) {
              const push = ((150 - dist) / 150) * 0.6;
              p.x += (dx / dist) * push;
              p.y += (dy / dist) * push;
            }
          }
          if (p.x < -10) p.x = width + 10;
          else if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          else if (p.y > height + 10) p.y = -10;
        }
        ctx.fillStyle = colors[p.c] ?? "";
        ctx.globalAlpha = 0.14;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors[1] ?? "";
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (!a) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          if (!b) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DISTANCE) {
            ctx.globalAlpha = (1 - dist / LINK_DISTANCE) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      draw(true);
      if (pointer.active) {
        pointer.lx += (pointer.x - pointer.lx) * 0.12;
        pointer.ly += (pointer.y - pointer.ly) * 0.12;
        if (lightRef.current) {
          lightRef.current.style.transform = `translate3d(${pointer.lx}px, ${pointer.ly}px, 0)`;
        }
        if (orbsRef.current) {
          const px = (pointer.lx / width - 0.5) * -36;
          const py = (pointer.ly / height - 0.5) * -36;
          orbsRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches) draw(false);
      else frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!pointer.active) {
        pointer.active = true;
        pointer.lx = e.clientX;
        pointer.ly = e.clientY;
        if (lightRef.current) lightRef.current.style.opacity = "1";
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onResize = () => {
      resize();
      if (reduceMotion.matches) draw(false);
    };

    readColors();
    resize();
    start();

    // The theme switcher changes data-theme on <html>; pick the new colors up.
    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduceMotion.matches) draw(false);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    reduceMotion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="live-bg" aria-hidden="true">
      <div className="bg-plasma bg-plasma-1" />
      <div className="bg-plasma bg-plasma-2" />
      <div className="live-bg-grid-mask">
        <div className="live-bg-grid" />
      </div>
      <div ref={orbsRef} className="live-bg-orbs">
        <span className="bg-orb bg-orb-1" />
        <span className="bg-orb bg-orb-2" />
        <span className="bg-orb bg-orb-3" />
      </div>
      <span className="bg-beam bg-beam-1" />
      <span className="bg-beam bg-beam-2" />
      <svg className="bg-wave bg-wave-1" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 60 Q150 0 300 60 T600 60 T900 60 T1200 60 V120 H0Z" fill="currentColor" />
      </svg>
      <svg className="bg-wave bg-wave-2" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 70 Q150 20 300 70 T600 70 T900 70 T1200 70 V120 H0Z" fill="currentColor" />
      </svg>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div ref={lightRef} className="cursor-light" />
    </div>
  );
}
