export const W = 960;
export const H = 720;
export const FPS = 30;
export const FRAMES = 232;

export const INK = '#050505';
export const CARD_WHITE = '#F2F5F6';
export const BRAND = '#1A1F3E';
export const BRAND_ICON = '#59E0C8';

export const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));

export const easeInOut = (t: number) =>
	t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
