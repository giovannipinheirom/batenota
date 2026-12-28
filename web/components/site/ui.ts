/**
 * Classes shared by the new site pages. The `site-ui` class (app/globals.css) scopes the site's
 * colors to these pages, header and footer without touching the dashboard.
 */
const BUTTON =
  "inline-flex min-h-12 items-center justify-center rounded-[10px] px-5.5 py-2 text-center text-[15px] font-semibold transition-[opacity,background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0";

export const BUTTON_GREEN = `${BUTTON} bg-accent text-white hover:opacity-90`;
export const BUTTON_OUTLINE = `${BUTTON} border border-border-strong text-text hover:bg-text/[0.05]`;
/** For paper and green backgrounds. */
export const BUTTON_INK = `${BUTTON} bg-ink text-white hover:opacity-90`;
export const BUTTON_INK_OUTLINE = `${BUTTON} border border-ink/40 text-ink hover:bg-ink/[0.06]`;

/** On the blue bands. */
export const BUTTON_YELLOW = `${BUTTON} bg-via-amarela text-ink hover:bg-white`;
export const BUTTON_ON_BLUE = `${BUTTON} border border-white/50 text-white hover:bg-white/10`;

export const CONTAINER = "mx-auto w-full max-w-[1120px]";
export const H1 = "text-balance text-[clamp(42px,6vw,80px)] font-display font-bold leading-[0.98] tracking-[-0.025em]";
export const H2 = "text-balance text-[clamp(32px,4.2vw,54px)] font-display font-bold leading-[1.04] tracking-[-0.02em]";
export const LEAD = "text-pretty text-[18px] leading-[1.55]";

export const SIGNUP_HREF = "/login?mode=signup";
export const LOGIN_HREF = "/login?mode=login";
