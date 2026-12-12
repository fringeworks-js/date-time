import type { CalendarDate } from '../types';
import toYearMonth from './toYearMonth';

const date = (value: string) => value as CalendarDate;

describe('toYearMonth', () => {
  it('日付がどの月かを返す', () => {
    expect(toYearMonth(date('2026-12-03'))).toBe('2026-12');
    expect(toYearMonth(date('2026-12-31'))).toBe('2026-12');
  });

  it('closingDay を指定すると、締め日で数えて何月分かを返す', () => {
    expect(toYearMonth(date('2026-12-20'), { closingDay: 20 })).toBe('2026-12');
    expect(toYearMonth(date('2026-12-21'), { closingDay: 20 })).toBe('2027-01');
    expect(toYearMonth(date('2026-11-21'), { closingDay: 20 })).toBe('2026-12');
  });

  it("closingDay: 'last' は暦の月と同じ", () => {
    expect(toYearMonth(date('2026-12-31'), { closingDay: 'last' })).toBe(
      '2026-12',
    );
  });

  it('その月の日数より大きい締め日は末日として扱う', () => {
    expect(toYearMonth(date('2026-02-28'), { closingDay: 30 })).toBe('2026-02');
    expect(toYearMonth(date('2026-03-01'), { closingDay: 30 })).toBe('2026-03');
    expect(toYearMonth(date('2026-03-31'), { closingDay: 30 })).toBe('2026-04');
  });

  it('9999年12月より後になる場合と、正しくない締め日は RangeError', () => {
    expect(() => toYearMonth(date('9999-12-25'), { closingDay: 20 })).toThrow(
      'The resulting YearMonth is out of range.',
    );
    expect(() => toYearMonth(date('2026-12-03'), { closingDay: 0 })).toThrow(
      "Invalid closingDay: 0. Expected an integer from 1 to 31, or 'last'.",
    );
    expect(() => toYearMonth(date('2026-12-03'), { closingDay: 32 })).toThrow(
      RangeError,
    );
  });
});
