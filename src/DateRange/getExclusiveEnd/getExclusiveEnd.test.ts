import type { Bounded, DateRange } from '../types';
import getExclusiveEnd from './getExclusiveEnd';

describe('getExclusiveEnd', () => {
  it('終わりの次の日', () => {
    expect(
      getExclusiveEnd({ start: '2026-12-01', end: '2026-12-07' } as Bounded),
    ).toBe('2026-12-08');
    expect(
      getExclusiveEnd({ start: null, end: '2026-12-31' } as DateRange),
    ).toBe('2027-01-01');
  });

  it('終わりが開いていれば null', () => {
    expect(
      getExclusiveEnd({ start: '2026-12-01', end: null } as DateRange),
    ).toBeNull();
  });

  it('終わりが 9999-12-31 なら RangeError', () => {
    expect(() =>
      getExclusiveEnd({ start: null, end: '9999-12-31' } as DateRange),
    ).toThrow(
      'The resulting DateRange is out of range. Years must be between 0001 and 9999.',
    );
  });
});
