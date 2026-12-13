import type { DateTime } from '../types';
import getSecond from './getSecond';

describe('getSecond', () => {
  it('秒（0〜59）を返す', () => {
    expect(getSecond('2026-12-03T20:30:15' as DateTime)).toBe(15);
    expect(getSecond('2026-12-03T00:00:00' as DateTime)).toBe(0);
    expect(getSecond('2026-12-03T23:59:59' as DateTime)).toBe(59);
  });
});
