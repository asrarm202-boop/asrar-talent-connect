import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Types the text out once. The full text is always in the page (for layout, search engines
// and screen readers); only the visible copy on top of it is typed.
export function Typewriter({
  text,
  startDelay = 0,
  speed = 34,
  className,
}: {
  text: string;
  startDelay?: number;
  speed?: number;
  className?: string;
}) {
  const [count, setCount] = useState(text.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    let interval: number | undefined;
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            window.clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [text, startDelay, speed]);

  return (
    <span className={cn("relative block", className)}>
      <span className="opacity-0">{text}</span>
      <span className="absolute inset-0" aria-hidden="true">
        {text.slice(0, count)}
        <span className="type-caret" />
      </span>
    </span>
  );
}
