import { Point } from './geometry';

interface ThreadStyle {
  color: string;
  background: string;
  width: number;
}

const SEGMENT = 9;
const CROSSING_GAP = 7;

const strokeRange = (
  context: CanvasRenderingContext2D,
  points: Point[],
  from: number,
  to: number,
) => {
  const first = Math.max(0, from);
  const last = Math.min(points.length - 1, to);

  context.beginPath();
  context.moveTo(points[first].x, points[first].y);
  for (let index = first + 1; index <= last; index += 1) {
    context.lineTo(points[index].x, points[index].y);
  }
  context.stroke();
};

export const drawThread = (
  context: CanvasRenderingContext2D,
  points: Point[],
  { color, background, width }: ThreadStyle,
) => {
  context.lineJoin = 'round';
  context.lineCap = 'butt';

  for (let index = 0; index < points.length - 1; index += SEGMENT) {
    context.strokeStyle = background;
    context.lineWidth = width + CROSSING_GAP;
    strokeRange(context, points, index, index + SEGMENT);
    context.strokeStyle = color;
    context.lineWidth = width;
    strokeRange(context, points, index - SEGMENT, index + SEGMENT);
  }
};
