"use client";

import { useEffect, useRef } from "react";

const DURATION = 900;

/** A whole number that counts up to its value. With reduced motion it is just the number. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const text = ref.current?.firstChild;
    if (!text || value === 0 || !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    let start: number | null = null;
    const step = (now: number) => {
      start ??= now;
      const progress = Math.min(1, (now - start) / DURATION);
      text.nodeValue = String(Math.round(value * (1 - (1 - progress) ** 4)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      text.nodeValue = String(value);
    };
  }, [value]);

  return <span ref={ref}>{String(value)}</span>;
}
