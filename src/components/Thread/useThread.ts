import { RefObject, useEffect } from 'react';
import { buildThread, clamp01 } from './geometry';
import { drawThread } from './drawThread';

interface ThreadRefs {
  stage: RefObject<HTMLElement>;
  canvas: RefObject<HTMLCanvasElement>;
  sheet: RefObject<HTMLElement>;
  track: RefObject<HTMLElement>;
}

const FOLLOW = 0.16;
const MAX_PIXEL_RATIO = 2;
const RESTING_HEIGHT = 0.84;
const STRAIGHT_AT = { horizontal: 0.8, vertical: 0.52 };

const readColors = (element: HTMLElement) => {
  const styles = getComputedStyle(element);
  const read = (name: string) => styles.getPropertyValue(name).trim();

  return {
    dark: {
      color: read('--color-thread-on-ink'),
      background: read('--color-ink'),
    },
    light: { color: read('--color-thread'), background: read('--color-paper') },
  };
};

export const useThread = ({ stage, canvas, sheet, track }: ThreadRefs) => {
  useEffect(() => {
    const stageElement = stage.current;
    const canvasElement = canvas.current;
    const sheetElement = sheet.current;
    const trackElement = track.current;
    const context = canvasElement?.getContext('2d');
    if (
      !stageElement ||
      !canvasElement ||
      !sheetElement ||
      !trackElement ||
      !context
    ) {
      return undefined;
    }

    const colors = readColors(stageElement);
    const narrow = window.matchMedia('(max-width: 60rem)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let shown = -1;

    const render = (time: number) => {
      const box = canvasElement.getBoundingClientRect();
      const stageBox = stageElement.getBoundingClientRect();
      const { width, height } = box;
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      const range = Math.max(1, stageBox.height - height);
      const scrolled = clamp01(-stageBox.top / range);
      const target = still.matches ? Math.round(scrolled) : scrolled;

      shown =
        shown < 0 || still.matches ? target : shown + (target - shown) * FOLLOW;

      if (
        canvasElement.width !== Math.round(width * ratio) ||
        canvasElement.height !== Math.round(height * ratio)
      ) {
        canvasElement.width = Math.round(width * ratio);
        canvasElement.height = Math.round(height * ratio);
      }

      const trackBox = trackElement.getBoundingClientRect();
      const vertical = narrow.matches;
      const settledAt = vertical
        ? trackBox.left - box.left + trackBox.width / 2
        : Math.min(
            trackBox.top - box.top + trackBox.height / 2,
            height * RESTING_HEIGHT,
          );
      const points = buildThread({
        viewport: { width, height },
        progress:
          shown / (vertical ? STRAIGHT_AT.vertical : STRAIGHT_AT.horizontal),
        vertical,
        settledAt,
        time: still.matches ? 0 : time,
      });
      const sheetTop = Math.max(
        0,
        Math.min(height, sheetElement.getBoundingClientRect().top - box.top),
      );
      const lineWidth = vertical ? 3 : 5;

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      [
        { top: 0, bottom: sheetTop, tone: colors.dark },
        { top: sheetTop, bottom: height, tone: colors.light },
      ]
        .filter(({ top, bottom }) => bottom > top)
        .forEach(({ top, bottom, tone }) => {
          context.save();
          context.beginPath();
          context.rect(0, top, width, bottom - top);
          context.clip();
          drawThread(context, points, { ...tone, width: lineWidth });
          context.restore();
        });
    };

    const loop = (time: number) => {
      render(time);
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
      else if (!frame) frame = requestAnimationFrame(loop);
    });
    observer.observe(stageElement);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [stage, canvas, sheet, track]);
};
