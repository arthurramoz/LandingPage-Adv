export interface Point {
  x: number;
  y: number;
}

export interface Viewport {
  width: number;
  height: number;
}

export interface ThreadShape {
  viewport: Viewport;
  progress: number;
  vertical: boolean;
  settledAt: number;
  time?: number;
}

export const THREAD_POINTS = 2200;

const OFFSCREEN = 300;
const EDGE = 60;
const LOOSE_END = 0.07;
const SOFTENING = 16;

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export const ease = (value: number) => value * value * (3 - 2 * value);

const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

const tangledPoint = (
  position: number,
  { width, height }: Viewport,
  vertical: boolean,
  time: number,
): Point => {
  const centerX = width * (vertical ? 0.52 : 0.64);
  const centerY = height * (vertical ? 0.31 : 0.4);
  const radiusX = Math.min(width * (vertical ? 0.36 : 0.28), 460);
  const radiusY = Math.min(height * (vertical ? 0.15 : 0.235), 260);
  const angle = 2.9 + position * 62;
  const reach = 0.62 + 0.3 * Math.sin(position * 23 + 1);
  const breath = 1 + 0.012 * Math.sin(time / 1400 + position * 9);

  const knot = {
    x:
      centerX +
      radiusX *
        breath *
        (reach * Math.cos(angle) + 0.34 * Math.sin(position * 11 + 0.6)),
    y:
      centerY +
      radiusY *
        breath *
        (reach * Math.sin(angle) + 0.34 * Math.cos(position * 15)),
  };
  const start = vertical
    ? { x: width * 0.76, y: -OFFSCREEN }
    : { x: -EDGE, y: height * 0.3 };
  const end = vertical
    ? { x: width + OFFSCREEN, y: height + OFFSCREEN }
    : { x: width + EDGE, y: height * 0.56 };
  const entering = ease(clamp01(position / LOOSE_END));
  const leaving = ease(clamp01((position - 1 + LOOSE_END) / LOOSE_END));

  return {
    x: mix(mix(start.x, knot.x, entering), end.x, leaving),
    y: mix(mix(start.y, knot.y, entering), end.y, leaving),
  };
};

const settledPoint = (
  position: number,
  { width, height }: Viewport,
  vertical: boolean,
  settledAt: number,
): Point =>
  vertical
    ? { x: settledAt, y: mix(-EDGE, height + EDGE, position) }
    : { x: mix(-EDGE, width + EDGE, position), y: settledAt };

const soften = (points: Point[]): Point[] => {
  const totals: Point[] = [{ x: 0, y: 0 }];
  points.forEach(({ x, y }, index) => {
    totals.push({ x: totals[index].x + x, y: totals[index].y + y });
  });

  return points.map((_, index) => {
    const reach = Math.min(SOFTENING, index, points.length - 1 - index);
    const from = totals[index - reach];
    const to = totals[index + reach + 1];
    const count = reach * 2 + 1;

    return { x: (to.x - from.x) / count, y: (to.y - from.y) / count };
  });
};

export const buildThread = ({
  viewport,
  progress,
  vertical,
  settledAt,
  time = 0,
}: ThreadShape): Point[] => {
  const released = ease(clamp01(progress));

  const points = Array.from({ length: THREAD_POINTS }, (_, index) => {
    const position = index / (THREAD_POINTS - 1);
    const loosened = ease(clamp01(released * 1.8 - position * 0.8));
    const from = tangledPoint(position, viewport, vertical, time);
    const to = settledPoint(position, viewport, vertical, settledAt);

    return { x: mix(from.x, to.x, loosened), y: mix(from.y, to.y, loosened) };
  });

  return soften(points);
};
