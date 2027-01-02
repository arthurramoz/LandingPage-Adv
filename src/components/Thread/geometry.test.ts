import { describe, expect, it } from 'vitest';
import { buildThread, THREAD_POINTS } from './geometry';

const desktop = { width: 1440, height: 900 };
const phone = { width: 390, height: 844 };

describe('buildThread', () => {
  it('começa embolado, ocupando a altura da abertura', () => {
    const heights = buildThread({
      viewport: desktop,
      progress: 0,
      vertical: false,
      settledAt: 500,
    }).map(({ y }) => y);

    expect(heights).toHaveLength(THREAD_POINTS);
    expect(Math.max(...heights) - Math.min(...heights)).toBeGreaterThan(300);
  });

  it('termina como linha reta na altura dos passos', () => {
    const points = buildThread({
      viewport: desktop,
      progress: 1,
      vertical: false,
      settledAt: 500,
    });

    points.forEach(({ y }) => expect(y).toBeCloseTo(500));
    expect(points[0].x).toBeLessThan(0);
    expect(points[THREAD_POINTS - 1].x).toBeGreaterThan(desktop.width);
  });

  it('no celular termina na vertical, ao lado dos passos', () => {
    buildThread({
      viewport: phone,
      progress: 1,
      vertical: true,
      settledAt: 27,
    }).forEach(({ x }) => expect(x).toBeCloseTo(27));
  });

  it.each([0, 0.25, 0.5, 0.75, 1])(
    'mantém as pontas fora da tela com %s do caminho',
    progress => {
      const points = buildThread({
        viewport: phone,
        progress,
        vertical: true,
        settledAt: 27,
      });
      const last = points[THREAD_POINTS - 1];

      expect(points[0].y).toBeLessThan(0);
      expect(last.y).toBeGreaterThan(phone.height);
    },
  );
});
