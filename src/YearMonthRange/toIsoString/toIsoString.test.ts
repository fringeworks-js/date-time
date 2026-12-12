import type { YearMonthRange } from '../types';
import toIsoString from './toIsoString';

describe('toIsoString', () => {
  it('ISO 8601 の範囲の文字列（開いた端は ..）', () => {
    expect(
      toIsoString({ start: '2026-04', end: '2027-03' } as YearMonthRange),
    ).toBe('2026-04/2027-03');
    expect(toIsoString({ start: null, end: '2027-03' } as YearMonthRange)).toBe(
      '../2027-03',
    );
  });
});
