import { hi, paintFine, size } from "./scene.mjs";

type Frame = { theme: "light" | "dark"; t: number; slices: boolean; pixels?: Uint8ClampedArray };

self.onmessage = ({ data }: MessageEvent<Frame>) => {
  const { theme, t, slices } = data;
  const pixels = data.pixels ?? new Uint8ClampedArray(size.w * size.h * hi * hi * 4);
  paintFine(pixels, { theme, t, slices, noMelt: true });
  self.postMessage(pixels, { transfer: [pixels.buffer] });
};
