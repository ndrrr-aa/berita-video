import { spring } from "remotion";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

type SpringConfig = {
  damping?: number;
  mass?: number;
  stiffness?: number;
  overshootClamping?: boolean;
};

export const springAt = (
  frame: number,
  fps: number,
  delay: number,
  config: SpringConfig = { damping: 15, mass: 0.6, stiffness: 120 },
): number => spring({ frame: frame - delay, fps, config });

// muncul dari bawah dengan opacity - dipakai untuk blok teks
export const rise = (progress: number, distance = 26): React.CSSProperties => {
  const p = clamp01(progress);
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * distance}px)`,
  };
};

// kata yang naik dari balik topeng, dengan blur halus saat masuk
export const wordIn = (progress: number, distance = 44): React.CSSProperties => {
  const p = clamp01(progress);
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * distance}px)`,
    filter: p > 0.985 ? undefined : `blur(${(1 - p) * 3.5}px)`,
  };
};
