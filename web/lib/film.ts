/**
 * The film of the home: the dashboard, in HTML and CSS, played like a video. Every moving piece is a Web Animation of
 * the same length, so all of them stop, go on and jump to a second together. Times are in seconds.
 */
export const FILM_SECONDS = 27;
export const CHAPTERS = [
  { id: "sale", start: 0, end: 7 },
  { id: "note", start: 7, end: 12.5 },
  { id: "manual", start: 12.5, end: 20 },
  { id: "year", start: 20, end: 27 },
] as const;

export interface Move {
  at: number;
  /** Seconds it takes. */
  for: number;
  to: Keyframe;
  easing?: string;
}

const SOFT = "cubic-bezier(0.3, 0, 0.1, 1)";

/** Turns moves into keyframes over the whole film: each piece holds its last state until its next move. */
export function track(start: Keyframe, moves: readonly Move[]): Keyframe[] {
  const frames: Keyframe[] = [{ ...start, offset: 0 }];
  let state = start;
  for (const move of moves) {
    frames.push({ ...state, offset: move.at / FILM_SECONDS, easing: move.easing ?? SOFT });
    state = { ...state, ...move.to };
    frames.push({ ...state, offset: Math.min(1, (move.at + move.for) / FILM_SECONDS) });
  }
  frames.push({ ...state, offset: 1 });
  return frames;
}

export interface Shot {
  /** Centre of what the camera looks at, and how wide a piece of the scene it takes. */
  x: number;
  y: number;
  width: number;
}

/** The transform that shows a shot in a window of the given size, never past the edges of the scene. */
export function camera(shot: Shot, view: { width: number; height: number }, scene: { width: number; height: number }): string {
  const scale = Math.max(view.width / shot.width, view.width / scene.width, view.height / scene.height);
  const place = (size: number, centre: number, whole: number) => Math.min(0, Math.max(size - whole * scale, size / 2 - centre * scale));
  return `translate(${place(view.width, shot.x, scene.width).toFixed(2)}px, ${place(view.height, shot.y, scene.height).toFixed(2)}px) scale(${scale.toFixed(4)})`;
}
