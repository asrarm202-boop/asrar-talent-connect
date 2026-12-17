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
          className="animate-fade-up absolute bottom-full left-0 mb-3 max-h-[calc(100dvh-7rem)] w-72 max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-2xl border border-primary/30 bg-popover/95 p-4 shadow-card backdrop-blur-xl [animation-duration:0.3s]"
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
          <div
            role="radiogroup"
            aria-label={themeStudio.heading}
            className="mt-3 grid grid-cols-2 gap-2"
          >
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
                    "rounded-xl border p-1.5 text-left transition-[border-color,background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/40",
                    selected
                      ? "theme-pop border-primary bg-primary/10 shadow-glow"
                      : "border-border hover:border-primary/50 hover:bg-accent",
                  )}
                >
                  {/* Thumbnail: painted with that theme's own colors. */}
                  <span
                    data-theme={theme.id}
                    className="relative block h-14 overflow-hidden rounded-lg border border-border bg-background"
                    aria-hidden="true"
                  >
                    <span className="absolute -right-3 -top-4 h-12 w-12 rounded-full bg-primary-glow/50 blur-md" />
                    <span className="absolute -bottom-4 -left-2 h-10 w-10 rounded-full bg-cyan/40 blur-md" />
                    <span className="absolute left-2 top-2 h-1.5 w-12 rounded-full bg-gradient-primary" />
                    <span className="absolute left-2 top-5 h-1 w-8 rounded-full bg-muted-foreground/60" />
                    <span className="absolute bottom-2 left-2 h-3 w-7 rounded-full bg-gradient-primary" />
                    <span className="absolute bottom-2 right-2 h-5 w-5 rounded-full border border-cyan bg-card" />
                  </span>
                  <span className="mt-1.5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 px-0.5">
                    <span className="min-w-0 truncate text-xs font-semibold text-foreground">
                      {theme.label}
                    </span>
                    {selected && (
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span className="sr-only">{themeStudio.activeLabel}</span>
                      </span>
                    )}
                  </span>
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
