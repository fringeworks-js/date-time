import { toParts } from '../../_internal/_calendarDate';
import { findMonthDay } from '../../_internal/_monthDaySearch';
import type { MonthDay } from '../../MonthDay/types';
import type { MonthDaySearchOptions } from '../getNextMonthDay/types';
import type { CalendarDate } from '../types';

/**
 * 指定した月日の、前の日付（「前回の誕生日」など）
 *
 * 基準の日付がその月日なら、1年前を返す。`inclusive: true` を指定すると、基準の日付を返す。
 * 2月29日は、うるう年でない年にはデフォルトで2月28日として扱う（`{ leapDay: 'mar1' }` を指定すると3月1日）。
 * @param date 基準の日付
 * @param monthDay 月日
 * @param options オプション
 * @returns 指定した月日の、前の日付
 * @throws {RangeError} オプションが不正な場合や、0001年1月1日より前になる場合
 */
export default function getPreviousMonthDay(
  date: CalendarDate,
  monthDay: MonthDay,
  options: MonthDaySearchOptions = {},
): CalendarDate {
  return findMonthDay(toParts(date), monthDay, options, -1);
}
