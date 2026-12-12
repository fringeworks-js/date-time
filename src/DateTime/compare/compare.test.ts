import type { DateTime } from '../types';
import compare from './compare';

const dateTime = (value: string) => value as DateTime;

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(
      compare(dateTime('2026-12-03T20:30:00'), dateTime('2026-12-03T20:30:01')),
    ).toBe(-1);
    expect(
      compare(dateTime('2026-12-03T20:30:00'), dateTime('2026-12-03T20:30:00')),
    ).toBe(0);
    expect(
      compare(dateTime('2026-12-04T00:00:00'), dateTime('2026-12-03T23:59:59')),
    ).toBe(1);
  });
});
