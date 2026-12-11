export const size: { w: number; h: number };
export const hi: number;
export const codex: { x: number; y: number; w: number; h: number; walk: number };

export function paintFine(
  data: Uint8ClampedArray,
  opts?: {
    theme?: "light" | "dark";
    t?: number;
    slices?: boolean;
    cards?: boolean;
    noMelt?: boolean;
  },
): void;

export function prebuild(opts?: {
  theme?: "light" | "dark";
  slices?: boolean;
  cards?: boolean;
  noMelt?: boolean;
}): void;
