import { toParts } from '../../_internal/_calendarDate';
import { findMonthDay } from '../../_internal/_monthDaySearch';
import type { MonthDay } from '../../MonthDay/types';
import type { CalendarDate } from '../types';
import type { MonthDaySearchOptions } from './types';

/**
 * 指定した月日の、次の日付（「次の誕生日」など）
 *
 * 基準の日付がその月日なら、1年後を返す。`inclusive: true` を指定すると、基準の日付を返す。
 * 2月29日は、うるう年でない年にはデフォルトで2月28日として扱う（`{ leapDay: 'mar1' }` を指定すると3月1日）。
 * @param date 基準の日付
 * @param monthDay 月日
 * @param options オプション
 * @returns 指定した月日の、次の日付
 * @throws {RangeError} オプションが不正な場合や、9999年12月31日より後になる場合
 */
export default function getNextMonthDay(
  date: CalendarDate,
  monthDay: MonthDay,
  options: MonthDaySearchOptions = {},
): CalendarDate {
  return findMonthDay(toParts(date), monthDay, options, 1);
}
