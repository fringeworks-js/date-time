import type { DateTime } from '../types';
import getMonth from './getMonth';

describe('getMonth', () => {
  it('月（1〜12）を返す', () => {
    expect(getMonth('2026-12-03T20:30:15' as DateTime)).toBe(12);
    expect(getMonth('2026-01-31T00:00:00' as DateTime)).toBe(1);
  });
});
