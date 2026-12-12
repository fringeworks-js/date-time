import type { DateTimeRange } from '../types';
import equals from './equals';

describe('equals', () => {
  it('始まりと終わりが同じなら true', () => {
    const a = { start: '2026-12-03T20:00:00', end: null } as DateTimeRange;
    expect(equals(a, { ...a })).toBe(true);
    expect(equals(a, { ...a, start: null })).toBe(false);
  });
});
