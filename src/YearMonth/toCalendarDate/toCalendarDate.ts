import { fromParts } from '../../_internal/_calendarDate';
import { getDaysInMonth } from '../../_internal/_civil';
import { createInvalidOptionError } from '../../_internal/_errors';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { CalendarDate } from '../../CalendarDate/types';
import type { YearMonth } from '../types';

/**
 * 年月に日を指定して、日付にする
 *
 * その月の日数より大きい日は末日になる（「毎月31日」は、2月は28日か29日）。
 * `'last'` を指定すると末日になる。
 * @param yearMonth 年月
 * @param day 日（1〜31 の整数）か、末日を表す `'last'`
 * @returns 日付
 * @throws {RangeError} 日が 1〜31 の整数でも `'last'` でもない場合
 */
export default function toCalendarDate(
  yearMonth: YearMonth,
  day: number | 'last',
): CalendarDate {
  if (day !== 'last' && (!Number.isInteger(day) || day < 1 || day > 31)) {
    throw createInvalidOptionError(
      'day',
      day,
      "an integer from 1 to 31, or 'last'",
    );
  }
  const { year, month } = toYearMonthParts(yearMonth);
  const daysInMonth = getDaysInMonth(year, month);
  return fromParts({
    year,
    month,
    day: day === 'last' ? daysInMonth : Math.min(day, daysInMonth),
  });
}
