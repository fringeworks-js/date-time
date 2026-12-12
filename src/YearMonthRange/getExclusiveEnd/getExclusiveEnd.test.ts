import type { YearMonthRange } from '../types';
import getExclusiveEnd from './getExclusiveEnd';

describe('getExclusiveEnd', () => {
  it('終わりの次の月。終わりが開いていれば null', () => {
    expect(
      getExclusiveEnd({ start: '2026-04', end: '2027-03' } as YearMonthRange),
    ).toBe('2027-04');
    expect(
      getExclusiveEnd({ start: null, end: '2026-12' } as YearMonthRange),
    ).toBe('2027-01');
    expect(
      getExclusiveEnd({ start: '2026-04', end: null } as YearMonthRange),
    ).toBeNull();
  });

  it('終わりが 9999-12 なら RangeError', () => {
    expect(() =>
      getExclusiveEnd({ start: null, end: '9999-12' } as YearMonthRange),
    ).toThrow(
      'The resulting YearMonthRange is out of range. Years must be between 0001 and 9999.',
    );
  });
});
