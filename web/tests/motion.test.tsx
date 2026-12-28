// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "@/components/site/reveal";
import { CountUp } from "@/components/ui/count-up";

let show: () => void;
const motion = (allowed: boolean) => vi.stubGlobal("matchMedia", () => ({ matches: allowed }));
const place = (top: number) => vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({ top } as DOMRect);

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) { show = () => callback([{ isIntersecting: true }]); }
    observe() {}
    disconnect() {}
  });
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

const state = (container: HTMLElement) => (container.firstElementChild as HTMLElement).dataset.reveal;

describe("Reveal", () => {
  it("waits below the screen and plays when it comes into view", () => {
    motion(true); place(5000);
    const { container } = render(<Reveal>x</Reveal>);
    expect(state(container)).toBe("wait");
    show();
    expect(state(container)).toBe("in");
  });

  it("never hides what is already on screen, nor anything with reduced motion", () => {
    motion(true); place(10);
    expect(state(render(<Reveal>x</Reveal>).container)).toBeUndefined();
    motion(false); place(5000);
    expect(state(render(<Reveal>x</Reveal>).container)).toBeUndefined();
  });
});

describe("CountUp", () => {
  it("ends on the exact number, and only shows it with reduced motion", () => {
    motion(true);
    const { container } = render(<CountUp value={13} />);
    vi.advanceTimersByTime(100);
    expect(Number(container.textContent)).toBeLessThan(13);
    vi.advanceTimersByTime(2000);
    expect(container.textContent).toBe("13");
    motion(false);
    expect(render(<CountUp value={7} />).container.textContent).toBe("7");
  });
});
