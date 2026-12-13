import type { DateTime } from '../types';
import getMinute from './getMinute';

describe('getMinute', () => {
  it('分（0〜59）を返す', () => {
    expect(getMinute('2026-12-03T20:30:15' as DateTime)).toBe(30);
    expect(getMinute('2026-12-03T00:00:00' as DateTime)).toBe(0);
    expect(getMinute('2026-12-03T23:59:59' as DateTime)).toBe(59);
  });
});
