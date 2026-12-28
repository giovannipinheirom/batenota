// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProductFilm } from "@/components/home/product-film";
import { CHAPTERS, FILM_SECONDS, camera, track } from "@/lib/film";
import { YEAR_TOTAL } from "@/lib/home-sample";
import pt from "@/messages/pt.json";

describe("film", () => {
  it("holds each state until the next move, in order", () => {
    const frames = track({ opacity: 0 }, [{ at: 2.7, for: 2.7, to: { opacity: 1 } }]);
    expect(frames.map(({ offset, opacity }) => [Number(offset!.toFixed(2)), opacity])).toEqual([[0, 0], [0.1, 0], [0.2, 1], [1, 1]]);
  });

  it("covers its whole length with chapters", () => {
    expect(CHAPTERS[0].start).toBe(0);
    CHAPTERS.slice(1).forEach((chapter, index) => expect(chapter.start).toBe(CHAPTERS[index].end));
    expect(CHAPTERS.at(-1)!.end).toBe(FILM_SECONDS);
  });

  it("never shows past the edges of the scene", () => {
    const view = { width: 560, height: 320 };
    const scene = { width: 1120, height: 640 };
    expect(camera({ x: 0, y: 0, width: 560 }, view, scene)).toBe("translate(0.00px, 0.00px) scale(1.0000)");
    expect(camera({ x: 1120, y: 640, width: 560 }, view, scene)).toBe("translate(-560.00px, -320.00px) scale(1.0000)");
    expect(camera({ x: 0, y: 0, width: 9000 }, view, scene)).toBe("translate(0.00px, 0.00px) scale(0.5000)");
  });

  it("tells the same year as the rest of the home", () => {
    const { total, issuedTotal, manualTotal } = pt.Home.film.year;
    const reais = (text: string) => Number(text.replace(/[^\d,]/g, "").replace(",", "."));
    expect(reais(total)).toBe(YEAR_TOTAL);
    expect(reais(issuedTotal) + reais(manualTotal)).toBe(YEAR_TOTAL);
  });
});

describe("ProductFilm", () => {
  type Fake = { frames: Keyframe[]; currentTime: number; running: boolean; play(): void; pause(): void; cancel(): void };
  let made: Fake[];
  let look: (seen: boolean) => void;
  const setup = (motion: boolean) => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduced-motion") && motion }));
    render(<NextIntlClientProvider locale="pt" messages={pt}><ProductFilm /></NextIntlClientProvider>);
  };

  beforeEach(() => {
    made = [];
    vi.stubGlobal("ResizeObserver", class {
      constructor(private callback: () => void) {}
      observe() { this.callback(); }
      disconnect() {}
    });
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) { look = (seen) => callback([{ isIntersecting: seen }]); }
      observe() {}
      disconnect() {}
    });
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(1120);
    vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(640);
    Element.prototype.animate = function (frames) {
      const fake: Fake = { frames: frames as Keyframe[], currentTime: 0, running: true, play() { this.running = true; }, pause() { this.running = false; }, cancel() {} };
      made.push(fake);
      return fake as unknown as Animation;
    };
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    delete (Element.prototype as Partial<Element>).animate;
  });

  it("gives the browser keyframes in order for every piece", () => {
    setup(true);
    expect(made.length).toBeGreaterThan(20);
    for (const { frames } of made) {
      const offsets = frames.map((frame) => frame.offset!);
      expect(offsets).toEqual([...offsets].sort((a, b) => a - b));
      expect(offsets.at(-1)).toBeLessThanOrEqual(1);
    }
  });

  it("plays only on screen, stops on the button and jumps to a chapter", () => {
    setup(true);
    expect(made.some((piece) => piece.running)).toBe(false);
    look(true);
    expect(made.every((piece) => piece.running)).toBe(true);
    look(false);
    expect(made.some((piece) => piece.running)).toBe(false);
    look(true);
    fireEvent.click(screen.getByRole("button", { name: "Pausar demonstração" }));
    expect(made.some((piece) => piece.running)).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "O ano sob controle" }));
    expect(made.every((piece) => piece.currentTime === 20_000)).toBe(true);
  });

  it("stays on a still with reduced motion until asked to play", () => {
    setup(false);
    look(true);
    expect(made.some((piece) => piece.running)).toBe(false);
    expect(made[0].currentTime).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Tocar demonstração" }));
    expect(made.every((piece) => piece.running)).toBe(true);
  });
});
