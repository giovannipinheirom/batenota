import { cn } from "@/lib/utils";

interface BrandLogoProps {
  /** Height in pixels. */
  size?: number;
  /** `color` on light grounds, `white` on blue or ink, `ink` for a single color (also on yellow). */
  variant?: "color" | "white" | "ink";
  className?: string;
}

/** Nota com picote + moeda = "b". `lens` é onde as duas batem; sem ela, o fundo aparece. */
const COLORS = {
  color: { note: "#2433b5", coin: "#ffcf33", lens: "#11153b", text: "#2433b5" },
  white: { note: "#ffffff", coin: "#ffcf33", lens: null, text: "#ffffff" },
  ink: { note: "#11153b", coin: "#11153b", lens: null, text: "#11153b" },
} as const;

const NOTE = "M13 8H35A3 3 0 0 1 38 11V34A30 30 0 0 0 38 82V88L33.33 82L28.67 88L24 82L19.33 88L14.67 82L10 88V11A3 3 0 0 1 13 8Z";
const COIN = "M38 34A30 30 0 1 1 38 82Z";
const LENS = "M38 34A30 30 0 0 0 38 82Z";
const LETTERS = "M75.7 81.3Q70.4 81.3 66.4 79.2Q62.3 77.2 60.1 73.5Q57.9 69.8 57.9 64.9Q57.9 59.7 60.3 56Q62.7 52.4 66.8 50.4Q70.8 48.4 75.8 48.4Q83.1 48.4 87.6 51.7Q92.1 55 93.6 61.2L87.3 60.1V48.7Q87.3 46 85.4 44Q83.5 42 79.3 42Q76.6 42 73.1 42.6Q69.6 43.3 65.9 45.1L61.6 34.7Q66 32.5 71 31.2Q76.1 29.9 81.4 29.9Q88.2 29.9 92.8 32.3Q97.4 34.7 99.7 39.1Q101.9 43.5 101.9 49.3V80H90L87.1 70.5L93.6 68.5Q92 74.5 87.5 77.9Q83 81.3 75.7 81.3ZM80.2 70.9Q83.5 70.9 85.5 69.2Q87.4 67.5 87.4 64.9Q87.4 62.1 85.5 60.5Q83.5 58.9 80.2 58.9Q76.9 58.9 75 60.5Q73.1 62.1 73.1 64.9Q73.1 67.5 75 69.2Q76.9 70.9 80.2 70.9ZM132 80.8Q123.9 80.8 119.2 76.8Q114.6 72.8 114.6 63.7V31.7L114.4 31.1L117.4 19.3H129.2V60.5Q129.2 63.9 130.8 65.3Q132.4 66.8 135 66.8Q136.5 66.8 137.9 66.5Q139.2 66.3 140.1 66V79.7Q138.4 80.2 136.4 80.5Q134.5 80.8 132 80.8ZM107 44.5V31.1H140.1V44.5ZM169.9 80.9Q162.6 80.9 157.1 77.8Q151.5 74.7 148.5 69Q145.4 63.3 145.4 55.6Q145.4 48 148.5 42.2Q151.5 36.4 157.1 33.1Q162.6 29.9 169.9 29.9Q177.4 29.9 182.9 33.3Q188.4 36.7 191.4 42.5Q194.4 48.2 194.4 55.4Q194.4 56.7 194.3 57.9Q194.2 59.1 194.1 59.8H156.8V49.4H182.9L181.2 53.7Q181.2 48.2 178.5 44.7Q175.7 41.2 170 41.2Q164.9 41.2 161.9 44.3Q158.8 47.4 158.8 52.5V58Q158.8 63.5 162 66.5Q165.1 69.6 170.7 69.6Q175.4 69.6 178.2 67.7Q180.9 65.8 182.8 63L192.7 68.5Q189.5 74.4 183.7 77.7Q177.9 80.9 169.9 80.9ZM230.3 29.9Q235.2 29.9 238.3 31.5Q241.4 33.2 243.1 36.1Q244.7 39 245.3 42.6Q245.8 46.3 245.8 50.2V80H231.2V51Q231.2 46.8 229.7 45.5Q228.2 44.1 225.7 44.1Q223.6 44.1 221.4 45Q219.1 45.8 217 47.3Q214.9 48.8 213.3 50.7L210.7 43.3H214.8V80H200.2V31.1H211L214 40.8L209 40.4Q211.6 37.5 214.9 35.1Q218.2 32.7 222.1 31.3Q226 29.9 230.3 29.9ZM276.8 81.2Q269.2 81.2 263.4 78Q257.6 74.7 254.4 68.9Q251.2 63.1 251.2 55.6Q251.2 48 254.4 42.2Q257.6 36.4 263.4 33.1Q269.2 29.9 276.8 29.9Q284.5 29.9 290.3 33.1Q296.1 36.4 299.4 42.2Q302.6 48 302.6 55.6Q302.6 63.1 299.4 68.9Q296.1 74.7 290.3 78Q284.5 81.2 276.8 81.2ZM276.8 67Q281.7 67 284.8 63.9Q287.8 60.7 287.8 55.6Q287.8 50.4 284.8 47.2Q281.7 44 276.8 44Q272.1 44 269.1 47.1Q266 50.3 266 55.5Q266 60.7 269.1 63.9Q272.1 67 276.8 67ZM330.6 80.8Q322.5 80.8 317.9 76.8Q313.2 72.8 313.2 63.7V31.7L313 31.1L316 19.3H327.8V60.5Q327.8 63.9 329.4 65.3Q331 66.8 333.6 66.8Q335.1 66.8 336.5 66.5Q337.8 66.3 338.7 66V79.7Q337 80.2 335.1 80.5Q333.1 80.8 330.6 80.8ZM305.6 44.5V31.1H338.7V44.5ZM361.8 81.3Q356.5 81.3 352.5 79.2Q348.4 77.2 346.2 73.5Q344 69.8 344 64.9Q344 59.7 346.4 56Q348.8 52.4 352.9 50.4Q356.9 48.4 361.9 48.4Q369.2 48.4 373.7 51.7Q378.2 55 379.7 61.2L373.4 60.1V48.7Q373.4 46 371.5 44Q369.6 42 365.4 42Q362.7 42 359.2 42.6Q355.7 43.3 352 45.1L347.7 34.7Q352.1 32.5 357.2 31.2Q362.2 29.9 367.5 29.9Q374.3 29.9 378.9 32.3Q383.5 34.7 385.8 39.1Q388 43.5 388 49.3V80H376.1L373.2 70.5L379.7 68.5Q378.1 74.5 373.6 77.9Q369.1 81.3 361.8 81.3ZM366.3 70.9Q369.6 70.9 371.6 69.2Q373.5 67.5 373.5 64.9Q373.5 62.1 371.6 60.5Q369.6 58.9 366.3 58.9Q363 58.9 361.1 60.5Q359.2 62.1 359.2 64.9Q359.2 67.5 361.1 69.2Q363 70.9 366.3 70.9Z";

function Mark({ variant }: { variant: keyof typeof COLORS }) {
  const c = COLORS[variant];
  return (
    <>
      <path d={NOTE} fill={c.note} />
      <path d={COIN} fill={c.coin} />
      {c.lens && <path d={LENS} fill={c.lens} />}
    </>
  );
}

export function BrandLogo({ size = 24, variant = "color", className }: BrandLogoProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="8 6 80 84" width={size * 0.952} height={size} aria-hidden className={className}>
      <Mark variant={variant} />
    </svg>
  );
}

export function BrandWordmark({ size = 24, variant = "color", className }: BrandLogoProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="4 8 402 78" width={size * 5.154} height={size} role="img" aria-label="Batenota" className={className}>
      <g transform="translate(-3.5 6.1) scale(.851)">
        <Mark variant={variant} />
      </g>
      <path transform="translate(16.5 0)" d={LETTERS} fill={COLORS[variant].text} />
    </svg>
  );
}

/** The mark on blue, coming together: the note and the coin arrive from each side and match. Goes inside a `Reveal`. */
export function MatchMark({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="8 6 80 84" aria-hidden className={cn("overflow-visible", className)}>
      <path d={NOTE} fill="#ffffff" className="match-note" />
      <path d={COIN} fill={COLORS.color.coin} className="match-coin" />
      <path d={LENS} fill={COLORS.color.lens} className="match-lens" />
    </svg>
  );
}
