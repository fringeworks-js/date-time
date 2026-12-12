import toYearMonth from '../../CalendarDate/toYearMonth/toYearMonth';
import type { CalendarDate } from '../../CalendarDate/types';
import fromCalendarDate from './fromCalendarDate';

const date = (value: string) => value as CalendarDate;

describe('fromCalendarDate', () => {
  it('日付がどの月かを返す', () => {
    expect(fromCalendarDate(date('2026-12-03'))).toBe('2026-12');
  });

  it('closingDay を指定すると、何月分かを返す', () => {
    expect(fromCalendarDate(date('2026-12-21'), { closingDay: 20 })).toBe(
      '2027-01',
    );
  });

  it('CalendarDate.toYearMonth と同じ結果になる', () => {
    for (const value of ['2026-02-28', '2026-03-31', '2026-12-21']) {
      for (const closingDay of [undefined, 'last', 20, 30] as const) {
        expect(fromCalendarDate(date(value), { closingDay })).toBe(
          toYearMonth(date(value), { closingDay }),
        );
      }
    }
  });
});
