import type { YearMonthRange } from '../types';
import toDateRange from './toDateRange';

describe('toDateRange', () => {
  it('始まりの月の1日から、終わりの月の末日まで', () => {
    expect(
      toDateRange({ start: '2026-04', end: '2027-02' } as YearMonthRange),
    ).toEqual({
      start: '2026-04-01',
      end: '2027-02-28',
    });
  });

  it('closingDay を渡すと締めの期間', () => {
    expect(
      toDateRange({ start: '2026-04', end: '2027-03' } as YearMonthRange, {
        closingDay: 20,
      }),
    ).toEqual({ start: '2026-03-21', end: '2027-03-20' });
    expect(
      toDateRange({ start: '2026-03', end: '2026-03' } as YearMonthRange, {
        closingDay: 30,
      }),
    ).toEqual({ start: '2026-03-01', end: '2026-03-30' });
  });

  it('開いた端は開いたまま', () => {
    expect(toDateRange({ start: null, end: null })).toEqual({
      start: null,
      end: null,
    });
  });

  it('0001年1月より前の日になれば RangeError', () => {
    expect(() =>
      toDateRange({ start: '0001-01', end: null } as YearMonthRange, {
        closingDay: 20,
      }),
    ).toThrow(RangeError);
  });
});
