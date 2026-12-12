import type { Instant } from '../types';
import compare from './compare';

const instant = (value: string) => value as Instant;

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(
      compare(
        instant('2026-12-03T11:30:00.000Z'),
        instant('2026-12-03T11:30:00.001Z'),
      ),
    ).toBe(-1);
    expect(
      compare(
        instant('2026-12-03T11:30:00.000Z'),
        instant('2026-12-03T11:30:00.000Z'),
      ),
    ).toBe(0);
    expect(
      compare(
        instant('2026-12-04T00:00:00.000Z'),
        instant('2026-12-03T23:59:59.999Z'),
      ),
    ).toBe(1);
  });
});
