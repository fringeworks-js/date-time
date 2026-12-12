import type { DateRange } from '../types';
import toDateTimeRange from './toDateTimeRange';

describe('toDateTimeRange', () => {
  it('始まりの日の0時から、終わりの次の日の0時まで', () => {
    expect(
      toDateTimeRange({ start: '2026-12-01', end: '2026-12-07' } as DateRange),
    ).toEqual({ start: '2026-12-01T00:00:00', end: '2026-12-08T00:00:00' });
  });

  it('開いた端は開いたまま', () => {
    expect(toDateTimeRange({ start: null, end: null })).toEqual({
      start: null,
      end: null,
    });
  });

  it('終わりが 9999-12-31 なら RangeError', () => {
    expect(() =>
      toDateTimeRange({ start: null, end: '9999-12-31' } as DateRange),
    ).toThrow(RangeError);
  });
});
