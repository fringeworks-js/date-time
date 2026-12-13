import type { DateTime } from '../types';
import getHour from './getHour';

describe('getHour', () => {
  it('時（0〜23）を返す', () => {
    expect(getHour('2026-12-03T20:30:15' as DateTime)).toBe(20);
    expect(getHour('2026-12-03T00:00:00' as DateTime)).toBe(0);
    expect(getHour('2026-12-03T23:59:59' as DateTime)).toBe(23);
  });
});
