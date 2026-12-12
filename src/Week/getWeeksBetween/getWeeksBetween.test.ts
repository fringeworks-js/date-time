import type { Week } from '../types';
import getWeeksBetween from './getWeeksBetween';

describe('getWeeksBetween', () => {
  it('週の差（end - start）', () => {
    expect(getWeeksBetween('2026-W52' as Week, '2027-W02' as Week)).toBe(3);
    expect(getWeeksBetween('2027-W02' as Week, '2026-W52' as Week)).toBe(-3);
  });
});
