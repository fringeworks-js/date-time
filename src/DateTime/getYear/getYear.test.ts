import type { DateTime } from '../types';
import getYear from './getYear';

describe('getYear', () => {
  it('年を返す', () => {
    expect(getYear('2026-12-03T20:30:15' as DateTime)).toBe(2026);
    expect(getYear('0001-01-01T00:00:00' as DateTime)).toBe(1);
    expect(getYear('9999-12-31T23:59:59' as DateTime)).toBe(9999);
  });
});
