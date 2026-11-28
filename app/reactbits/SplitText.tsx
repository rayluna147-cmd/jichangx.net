import React, { useEffect, useRef, useState } from "react";

interface SplitTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delayMs?: number;
}

/**
 * Adapted from React Bits SplitText (https://www.reactbits.dev/text-animations/split-text)
 * SSR-safe: renders full readable text in static HTML, progressively animates on viewport entry.
 */
export function SplitText({
  text,
  as: Tag = "h2",
  className = "",
  delayMs = 26,
}: SplitTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const chars = Array.from(text);

  return (
    <Tag ref={ref as React.RefObject<never>} className={className} aria-label={text}>
      {chars.map((char, i) => (
        <span
          key={`${char}-${i}`}
          aria-hidden="true"
          style={{
            display: "inline-block",
            whiteSpace: char === " " ? "pre" : undefined,
            transform: revealed ? "translateY(0)" : "translateY(16px)",
            opacity: revealed ? 1 : 0.01,
            transition: `transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(i * delayMs, 420)}ms, opacity 0.45s ease ${Math.min(i * delayMs, 420)}ms`,
          }}
        >
          {char}
        </span>
      ))}
    </Tag>
  );
}
