import type { DateTime } from '../types';
import getDayOfMonth from './getDayOfMonth';

describe('getDayOfMonth', () => {
  it('日（1〜31）を返す', () => {
    expect(getDayOfMonth('2026-12-03T20:30:15' as DateTime)).toBe(3);
    expect(getDayOfMonth('2026-01-31T00:00:00' as DateTime)).toBe(31);
    expect(getDayOfMonth('2024-02-29T12:00:00' as DateTime)).toBe(29);
  });
});
