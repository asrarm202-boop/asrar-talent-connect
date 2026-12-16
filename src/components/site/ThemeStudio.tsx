import { useEffect, useRef, useState } from "react";
import { Check, Palette, X } from "lucide-react";

import { themeStudio } from "@/content/site";
import { cn } from "@/lib/utils";

// Floating theme switcher. A theme is the data-theme attribute on <html>; its colors are in
// src/styles.css. The choice is saved in local storage and restored by the script in __root.tsx.
export function ThemeStudio() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setActive(document.documentElement.dataset["theme"] ?? themeStudio.defaultTheme);
    return () => window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const choose = (id: string) => {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.setAttribute("data-theme", id);
    setActive(id);
    try {
      window.localStorage.setItem(themeStudio.storageKey, id);
    } catch {
      // Storage can be blocked (private mode); the theme still applies for this visit.
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => root.classList.remove("theme-switching"), 700);
  };

  return (
    <div ref={rootRef} className="fixed bottom-5 left-5 z-40">
      {open && (
        <div
          id="theme-studio-panel"
          className="animate-fade-up absolute bottom-full left-0 mb-3 w-64 rounded-2xl border border-primary/30 bg-popover/95 p-4 shadow-card backdrop-blur-xl [animation-duration:0.3s]"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
            <p className="font-display text-sm font-semibold text-foreground">
              {themeStudio.heading}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={themeStudio.closeLabel}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div role="radiogroup" aria-label={themeStudio.heading} className="mt-3 grid gap-1.5">
            {themeStudio.themes.map((theme) => {
              const selected = active === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => choose(theme.id)}
                  className={cn(
                    "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-2.5 py-2 text-left text-sm font-medium text-foreground transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/40",
                    selected
                      ? "border-primary/60 bg-primary/10"
                      : "border-transparent hover:border-border hover:bg-accent",
                  )}
                >
                  <span
                    data-theme={theme.id}
                    className="block h-7 w-7 shrink-0 rounded-full border border-border bg-background p-1"
                  >
                    <span className="block h-full w-full rounded-full bg-gradient-primary" />
                  </span>
                  <span className="min-w-0 truncate">{theme.label}</span>
                  {selected && <Check className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="theme-studio-panel"
        aria-label={themeStudio.buttonLabel}
        title={themeStudio.buttonLabel}
        className="btn-shine glass flex h-12 items-center gap-2 rounded-full px-4 font-display text-sm font-semibold text-foreground shadow-glow transition-colors hover:border-primary/60"
      >
        <Palette className="h-5 w-5 text-cyan" aria-hidden="true" />
        <span>{themeStudio.buttonText}</span>
      </button>
    </div>
  );
}
