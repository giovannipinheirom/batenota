"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Building2, Check, FileText, House, MousePointer2, Pause, Play, Plug, Users } from "lucide-react";
import { BrandWordmark } from "@/components/ui/brand-logo";
import { CHAPTERS, FILM_SECONDS, camera, track, type Move, type Shot } from "@/lib/film";
import { cn } from "@/lib/utils";

const SCENE = { width: 1120, height: 640 };
const ROW = 76;
/** With reduced motion each chapter is a still, taken when its story is told. */
const STILL = [4.6, 11.4, 18.8, 25.5];

const LABEL = "text-[15px] text-text-2";
const OK = "inline-flex items-center gap-1.5 whitespace-nowrap rounded-[7px] bg-via-amarela px-2.5 py-1 text-[15px] font-semibold text-ink";

const fade = (at: number, to: 0 | 1, seconds = 0.35): Move => ({ at, for: seconds, to: { opacity: to } });
const pop = (at: number): Move => ({ at, for: 0.45, to: { opacity: 1, transform: "none" }, easing: "cubic-bezier(0.34, 1.5, 0.6, 1)" });
const SMALL = { opacity: 0, transform: "scale(0.8)" };
const LOW = { opacity: 0, transform: "translateY(18px)" };

/** What each piece does. The names are the `data-f` of the markup below. */
const TRACKS: Record<string, [Keyframe, Move[]]> = {
  // Views
  "view-home": [{ opacity: 1 }, [fade(6.7, 0), fade(26.6, 1)]],
  "view-note": [{ opacity: 0 }, [fade(6.9, 1), fade(12.6, 0)]],
  "view-form": [{ opacity: 0 }, [fade(12.8, 1), fade(20, 0)]],
  "view-year": [{ opacity: 0 }, [fade(20.2, 1), fade(26.6, 0)]],
  marker: [{ transform: "none" }, [{ at: 6.8, for: 0.4, to: { transform: "translateY(48px)" } }, { at: 20, for: 0.4, to: { transform: "translateY(144px)" } }, { at: 26.6, for: 0.4, to: { transform: "none" } }]],
  // 1. The sale arrives
  toast: [{ opacity: 0, transform: "translateX(60px)" }, [{ at: 0.9, for: 0.6, to: { opacity: 1, transform: "none" } }, { at: 2.9, for: 0.4, to: { opacity: 0 } }]],
  rows: [{ transform: `translateY(-${ROW}px)` }, [{ at: 1.9, for: 0.7, to: { transform: "none" } }]],
  "new-row": [{ backgroundColor: "#fff0bd" }, [{ at: 4.2, for: 1.4, to: { backgroundColor: "#ffffff" } }]],
  queued: [{ opacity: 1 }, [fade(3.5, 0, 0.2)]],
  authorized: [SMALL, [pop(3.6)]],
  "count-old": [{ opacity: 1, transform: "none" }, [{ at: 3.6, for: 0.4, to: { opacity: 0, transform: "translateY(-24px)" } }]],
  "count-new": [{ opacity: 0, transform: "translateY(24px)" }, [{ at: 3.6, for: 0.4, to: { opacity: 1, transform: "none" } }]],
  // 2. The note and who got it
  paper: [{ transform: "translateY(-101%)" }, [{ at: 7.1, for: 1, to: { transform: "none" } }]],
  "done-1": [LOW, [pop(8.2)]],
  "done-2": [LOW, [pop(8.9)]],
  "done-3": [LOW, [pop(9.6)]],
  path: [{ transform: "scaleY(0)" }, [{ at: 8.3, for: 1.4, to: { transform: "none" }, easing: "linear" }]],
  // 3. By hand
  "type-id": [{ clipPath: "inset(0 100% 0 0)" }, [{ at: 13.9, for: 1.1, to: { clipPath: "inset(0 0% 0 0)" }, easing: "steps(14)" }]],
  "found-name": [LOW, [pop(15.2)]],
  "type-amount": [{ clipPath: "inset(0 100% 0 0)" }, [{ at: 16.2, for: 0.7, to: { clipPath: "inset(0 0% 0 0)" }, easing: "steps(6)" }]],
  issue: [{ transform: "none" }, [{ at: 17.7, for: 0.12, to: { transform: "scale(0.95)" } }, { at: 17.85, for: 0.2, to: { transform: "none" } }]],
  issued: [{ opacity: 0, transform: "translateY(24px) scale(0.96)" }, [pop(18.1)]],
  // 4. The year
  bar: [{ transform: "scaleX(0)" }, [{ at: 21, for: 1.6, to: { transform: "none" } }]],
  within: [SMALL, [pop(22.6)]],
  "part-1": [LOW, [pop(23)]],
  "part-2": [LOW, [pop(23.4)]],
};

/** Where the mouse goes (a `data-f`), and when it clicks there. */
const CURSOR = [
  { to: "new-row", at: 4.9, for: 1.2, click: 6.4 },
  { to: "new-note", at: 10.8, for: 1.2, click: 12.3 },
  { to: "field-id", at: 12.9, for: 0.7, click: 13.7 },
  { to: "field-amount", at: 15.3, for: 0.6, click: 16 },
  { to: "issue", at: 16.9, for: 0.6, click: 17.7 },
  { to: "nav-companies", at: 18.9, for: 0.8, click: 19.8 },
] as const;

/** What the camera follows: a `data-f`, with the width it takes on a wide and on a narrow screen. */
const CAMERA = [
  { to: "toast", at: 0.6, for: 1, wide: 860, narrow: 500 },
  { to: "new-row-end", at: 2.2, for: 1, wide: 860, narrow: 500 },
  { to: null, at: 4.7, for: 1, wide: 1120, narrow: 560 },
  { to: "paper", at: 7, for: 0.9, wide: 900, narrow: 500 },
  { to: "steps", at: 8.4, for: 0.9, wide: 780, narrow: 430 },
  { to: "new-note", at: 10.6, for: 1.1, wide: 1120, narrow: 560 },
  { to: "form", at: 12.9, for: 0.9, wide: 760, narrow: 460 },
  { to: "issued", at: 17.6, for: 0.8, wide: 760, narrow: 460 },
  { to: "nav-companies", at: 18.8, for: 0.8, wide: 1120, narrow: 560 },
  { to: "year", at: 20.4, for: 1, wide: 820, narrow: 480 },
  { to: null, at: 25.9, for: 0.9, wide: 1120, narrow: 560 },
] as const;

/** Centre of a piece in the scene, whatever the camera and the animations are doing. */
function centre(piece: HTMLElement, scene: HTMLElement) {
  let x = piece.offsetWidth / 2;
  let y = piece.offsetHeight / 2;
  for (let node: HTMLElement | null = piece; node && node !== scene; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

function build(root: HTMLElement): Animation[] {
  const all = (name: string) => [...root.querySelectorAll<HTMLElement>(`[data-f="${name}"]`)];
  const scene = all("scene")[0];
  const view = { width: scene.parentElement!.clientWidth, height: scene.parentElement!.clientHeight };
  const narrow = window.matchMedia("(max-width: 39.99rem)").matches;
  const play = (element: HTMLElement, frames: Keyframe[]) => {
    const animation = element.animate(frames, { duration: FILM_SECONDS * 1000, iterations: Infinity });
    animation.pause();
    return animation;
  };
  const point = (name: string) => centre(all(name)[0], scene);
  const animations = Object.entries(TRACKS).flatMap(([name, [start, moves]]) => all(name).map((element) => play(element, track(start, moves))));

  const at = ({ x, y }: { x: number; y: number }) => ({ transform: `translate(${x}px, ${y}px)` });
  const cursor = all("cursor")[0];
  animations.push(play(cursor, track({ ...at({ x: 760, y: 700 }), opacity: 1 }, [
    ...CURSOR.map((move) => ({ at: move.at, for: move.for, to: at(point(move.to)), easing: "cubic-bezier(0.5, 0, 0.2, 1)" })),
    { at: 20.4, for: 0.9, to: { ...at({ x: 900, y: 700 }), opacity: 0 } },
  ])));
  animations.push(play(all("click")[0], track({ opacity: 0, transform: "scale(0.2)" }, CURSOR.flatMap(({ click }) => [
    { at: click, for: 0.01, to: { opacity: 0.55, transform: "scale(0.2)" } },
    { at: click + 0.02, for: 0.45, to: { opacity: 0, transform: "scale(1)" } },
    { at: click + 0.48, for: 0.01, to: { opacity: 0, transform: "scale(0.2)" } },
  ]))));

  const whole: Shot = narrow ? { x: 480, y: 260, width: 560 } : { x: 560, y: 320, width: 1120 };
  // On a phone the first scene is framed by the list, which fits whole.
  const target = (to: string) => (narrow && (to === "toast" || to === "new-row-end") ? "new-row" : to);
  const shot = (move: (typeof CAMERA)[number]) => ({ transform: camera(move.to ? { ...point(target(move.to)), width: narrow ? move.narrow : move.wide } : whole, view, SCENE) });
  animations.push(play(scene, track({ transform: camera(whole, view, SCENE) }, CAMERA.map((move) => ({ at: move.at, for: move.for, to: shot(move), easing: "cubic-bezier(0.6, 0, 0.2, 1)" })))));

  for (const { id, start, end } of CHAPTERS) {
    animations.push(play(all(`fill-${id}`)[0], track({ transform: "scaleX(0)" }, [{ at: start, for: end - start, to: { transform: "none" }, easing: "linear" }])));
  }
  return animations;
}

/** The dashboard working, played like a video, with its own controls. Sample data; the scene itself is decoration. */
export function ProductFilm() {
  const t = useTranslations("Home.film");
  const root = useRef<HTMLDivElement>(null);
  const film = useRef<{ animations: Animation[]; seen: boolean; stopped: boolean; calm: boolean }>({ animations: [], seen: false, stopped: false, calm: false });
  const [playing, setPlaying] = useState(false);

  const apply = () => {
    const { animations, seen, stopped } = film.current;
    const go = seen && !stopped;
    for (const animation of animations) {
      if (go) animation.play();
      else animation.pause();
    }
  };
  const seek = (seconds: number) => {
    for (const animation of film.current.animations) animation.currentTime = seconds * 1000;
  };

  useEffect(() => {
    const element = root.current;
    const state = film.current;
    if (!element || typeof element.animate !== "function" || typeof IntersectionObserver === "undefined" || typeof ResizeObserver === "undefined") return;
    state.calm = !window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    state.stopped = state.calm;
    setPlaying(!state.stopped);
    const window_ = element.querySelector<HTMLElement>("[data-window]")!;
    let width = 0;
    // The camera depends on the size of the window: a new size makes the film again, at the same second.
    const sizes = new ResizeObserver(() => {
      if (window_.clientWidth === width) return;
      width = window_.clientWidth;
      const now = state.animations[0]?.currentTime ?? (state.calm ? STILL[0] * 1000 : 0);
      for (const animation of state.animations) animation.cancel();
      state.animations = build(element);
      for (const animation of state.animations) animation.currentTime = now;
      apply();
    });
    const sight = new IntersectionObserver(([entry]) => {
      state.seen = entry.isIntersecting;
      apply();
    }, { threshold: 0.25 });
    sizes.observe(window_);
    sight.observe(window_);
    return () => {
      sizes.disconnect();
      sight.disconnect();
      for (const animation of state.animations) animation.cancel();
      state.animations = [];
    };
  }, []);

  const toggle = () => {
    film.current.stopped = playing;
    setPlaying(!playing);
    apply();
  };

  const nav = [["home", House], ["notes", FileText], ["customers", Users], ["companies", Building2], ["integrations", Plug]] as const;
  const rows = ["new", "consulting", "subscription", "workshop", "mentoring"] as const;
  const view = (name: string, children: ReactNode, first = false) => (
    <div data-f={`view-${name}`} className={cn("absolute inset-0 bg-[#eef0fb] p-9", name === "home" && "max-sm:right-auto max-sm:w-[540px]", !first && "opacity-0")}>{children}</div>
  );
  const field = (label: string, children: ReactNode, name?: string) => (
    <div>
      <p className={LABEL}>{label}</p>
      <div data-f={name} className="mt-1.5 flex h-13 items-center rounded-[10px] border border-border-strong bg-white px-4 text-[18px] font-medium">{children}</div>
    </div>
  );

  return (
    <div ref={root}>
      <div data-window aria-hidden className="film-window relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[#eef0fb] text-text shadow-[0_50px_100px_-30px_rgba(17,21,59,0.6)] ring-1 ring-ink/10 sm:aspect-[1120/640] sm:rounded-[28px]">
        <div data-f="scene" className="absolute left-0 top-0 flex h-[640px] w-[1120px] origin-top-left select-none text-[17px]">
          <div className="relative flex w-[212px] flex-none flex-col border-r border-border bg-white px-4 pt-8">
            <div className="px-2"><BrandWordmark size={26} /></div>
            <div className="relative mt-9">
              <span data-f="marker" className="absolute inset-x-0 top-0 h-12 rounded-[12px] bg-active" />
              {nav.map(([key, Icon]) => (
                <p key={key} data-f={`nav-${key}`} className="relative flex h-12 items-center gap-3 px-3.5 font-medium"><Icon size={19} strokeWidth={1.75} />{t(`nav.${key}`)}</p>
              ))}
            </div>
          </div>

          <div className="relative flex-1">
            {view("home", (
              <>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-display text-[32px] font-bold leading-none tracking-[-0.02em]">{t("home.title")}</p>
                    <p className={cn(LABEL, "mt-3")}>{t("home.month")}</p>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="relative font-display text-[64px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                      <span data-f="count-old" className="absolute inset-0 opacity-0">127</span>
                      <span data-f="count-new" className="inline-block">128</span>
                    </span>
                    <span className={LABEL}>{t("home.authorized")}</span>
                  </div>
                </div>
                <div className="mt-7 overflow-hidden rounded-[18px]">
                  <div data-f="rows" className="overflow-hidden rounded-b-[18px] bg-white">
                    {rows.map((row) => (
                      <div key={row} data-f={row === "new" ? "new-row" : undefined} style={{ height: ROW }} className="grid grid-cols-[1.3fr_1fr_0.8fr_132px] items-center gap-4 border-b border-border px-6 last:border-b-0 max-sm:grid-cols-[1fr_auto_116px] max-sm:gap-3 max-sm:px-4">
                        <span><span className="block font-semibold leading-tight">{t(`rows.${row}.service`)}</span><span className={LABEL}>{t(`rows.${row}.customer`)}</span></span>
                        <span className="text-text-2 max-sm:hidden">{t(`rows.${row}.source`)}</span>
                        <span className="text-right tabular-nums">{t(`rows.${row}.amount`)}</span>
                        <span data-f={row === "new" ? "new-row-end" : undefined} className="relative flex justify-end">
                          {row === "new" && <span data-f="queued" className="absolute right-0 whitespace-nowrap rounded-[7px] bg-active px-2.5 py-1 text-[15px] font-semibold opacity-0">{t("queued")}</span>}
                          <span data-f={row === "new" ? "authorized" : undefined} className={OK}>{t("authorized")}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div data-f="toast" className="absolute right-9 top-7 flex w-[360px] items-center gap-4 rounded-[18px] bg-ink px-5 py-4 text-white opacity-0 shadow-[0_24px_48px_-16px_rgba(17,21,59,0.6)]">
                  <span className="flex size-11 flex-none items-center justify-center rounded-full bg-via-amarela text-ink"><Check size={22} strokeWidth={3} /></span>
                  <span><span className="block font-semibold">{t("toast.title")}</span><span className="text-[16px] text-white/80">{t("toast.body")}</span></span>
                </div>
              </>
            ), true)}

            {view("note", (
              <>
                <div className="flex items-center justify-between">
                  <p className="font-display text-[32px] font-bold leading-none tracking-[-0.02em]">{t("note.title")}</p>
                  <span data-f="new-note" className="rounded-[10px] bg-accent px-5 py-3 font-semibold text-white">{t("note.new")}</span>
                </div>
                <div className="mt-7 grid grid-cols-[1fr_340px] gap-8">
                  <div className="overflow-hidden rounded-t-[14px]">
                    <div data-f="paper" className="picote bg-white px-8 pb-14 pt-8">
                      <p className={LABEL}>{t("note.amount")}</p>
                      <p className="mt-2 font-display text-[56px] font-bold leading-none tracking-[-0.025em]">{t("rows.new.amount")}</p>
                      {(["service", "customer", "source"] as const).map((key) => (
                        <p key={key} className="mt-5 flex justify-between gap-4 border-t border-dashed border-ink/40 pt-5 first-of-type:mt-7"><span className="text-text-2">{t(`note.${key}`)}</span><span className="font-semibold">{t(`rows.new.${key}`)}</span></p>
                      ))}
                    </div>
                  </div>
                  <div data-f="steps" className="relative self-start pt-2">
                    <span data-f="path" className="absolute bottom-10 left-[19px] top-8 w-[3px] origin-top bg-via-amarela" />
                    {([1, 2, 3] as const).map((step) => (
                      <div key={step} data-f={`done-${step}`} className="relative flex gap-4 pb-9 last:pb-0">
                        <span className="flex size-10 flex-none items-center justify-center rounded-full bg-via-amarela text-ink"><Check size={20} strokeWidth={3} /></span>
                        <span><span className="block text-[19px] font-semibold">{t(`note.steps.${step}.title`)}</span><span className="text-text-2">{t(`note.steps.${step}.body`)}</span></span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ))}

            {view("form", (
              <>
                <p className="font-display text-[32px] font-bold leading-none tracking-[-0.02em]">{t("form.title")}</p>
                <div data-f="form" className="relative mt-7 w-[560px] rounded-[20px] max-sm:w-[420px] max-sm:p-6 bg-white p-8 shadow-[0_10px_30px_-18px_rgba(17,21,59,0.4)]">
                  <div className="grid gap-5">
                    {field(t("form.taxId"), <span data-f="type-id" className="tabular-nums">11.444.777/0001-61</span>, "field-id")}
                    {field(t("form.customer"), <span data-f="found-name" className="flex flex-1 items-center justify-between">{t("rows.consulting.customer")}<Check size={20} strokeWidth={3} className="text-accent" /></span>)}
                    <div className="grid grid-cols-2 gap-5">
                      {field(t("form.service"), t("rows.consulting.service"))}
                      {field(t("form.amount"), <span data-f="type-amount" className="tabular-nums">{t("rows.consulting.amount")}</span>, "field-amount")}
                    </div>
                  </div>
                  <span data-f="issue" className="mt-7 flex h-14 items-center justify-center rounded-[12px] bg-accent text-[18px] font-semibold text-white">{t("form.issue")}</span>
                </div>
                <div data-f="issued" className="absolute left-[430px] top-[250px] flex w-[400px] max-sm:left-[46px] items-center gap-5 rounded-[20px] bg-via-amarela px-7 py-6 text-ink shadow-[0_30px_60px_-20px_rgba(17,21,59,0.55)]">
                  <span className="flex size-14 flex-none items-center justify-center rounded-full bg-ink text-via-amarela"><Check size={28} strokeWidth={3} /></span>
                  <span><span className="block font-display text-[26px] font-bold leading-tight">{t("form.done")}</span><span className="text-[17px]">{t("form.doneBody")}</span></span>
                </div>
              </>
            ))}

            {view("year", (
              <>
                <p className="font-display text-[32px] font-bold leading-none tracking-[-0.02em]">{t("year.title")}</p>
                <div data-f="year" className="mt-7 w-[680px] rounded-[20px] bg-white p-9 max-sm:w-[440px] max-sm:p-7 shadow-[0_10px_30px_-18px_rgba(17,21,59,0.4)]">
                  <p className={LABEL}>{t("year.label")}</p>
                  <p className="mt-2 font-display text-[76px] max-sm:text-[60px] font-bold leading-none tracking-[-0.03em] tabular-nums">{t("year.total")}</p>
                  <div className="mt-7 h-5 overflow-hidden rounded-full bg-active"><div data-f="bar" className="h-full w-[56%] origin-left rounded-full bg-accent" /></div>
                  <span data-f="within" className={cn(OK, "mt-5 text-[17px]")}><Check size={16} strokeWidth={3} />{t("year.within")}</span>
                  <p data-f="part-1" className="mt-7 flex justify-between border-t border-border pt-5"><span className="text-text-2">{t("year.issued")}</span><span className="font-semibold tabular-nums">{t("year.issuedTotal")}</span></p>
                  <p data-f="part-2" className="mt-5 flex justify-between border-t border-border pt-5"><span className="text-text-2">{t("year.manual")}</span><span className="font-semibold tabular-nums">{t("year.manualTotal")}</span></p>
                </div>
              </>
            ))}
          </div>

          <div data-f="cursor" className="absolute left-0 top-0 z-10 opacity-0">
            <span data-f="click" className="absolute -left-7 -top-7 size-14 rounded-full bg-accent opacity-0" />
            <MousePointer2 size={34} strokeWidth={1.5} className="relative -ml-1 -mt-1 fill-ink text-white drop-shadow-[0_4px_8px_rgba(17,21,59,0.35)]" />
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-4 sm:gap-6">
        <button type="button" onClick={toggle} aria-label={playing ? t("pause") : t("play")} className="flex size-12 flex-none cursor-pointer items-center justify-center rounded-full bg-accent text-white transition-transform hover:scale-105 active:scale-95">
          {playing ? <Pause aria-hidden size={20} className="fill-current" /> : <Play aria-hidden size={20} className="translate-x-px fill-current" />}
        </button>
        <ol className="grid flex-1 grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-4 md:gap-x-6">
          {CHAPTERS.map(({ id, start }, index) => (
            <li key={id}>
              <button type="button" onClick={() => seek(film.current.calm && !playing ? STILL[index] : start)} className="group block w-full cursor-pointer py-2 text-left">
                <span aria-hidden className="block h-1 overflow-hidden rounded-full bg-active transition-colors group-hover:bg-border-strong"><span data-f={`fill-${id}`} className="block h-full origin-left scale-x-0 rounded-full bg-accent" /></span>
                <span className="mt-3 block text-[16px] font-semibold leading-snug">{t(`chapters.${id}`)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-3 text-[14px] text-text-2">{t("sample")}</p>
    </div>
  );
}
