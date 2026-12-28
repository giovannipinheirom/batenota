"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Plays the entrance of what is inside (`rise`, `draw`, `pop`... in globals.css) when it scrolls into view. The page is
 * complete without it: only what is still below the screen is set to wait, so nothing is hidden without JavaScript.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined" || !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.dataset.reveal = "wait";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.reveal = "in";
      observer.disconnect();
    }, { rootMargin: "0px 0px -12% 0px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return <div ref={ref} className={cn("moves-on-load", className)}>{children}</div>;
}
