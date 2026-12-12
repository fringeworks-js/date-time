import { toParts } from '../../_internal/_calendarDate';
import { findMonthDay } from '../../_internal/_monthDaySearch';
import type { MonthDay } from '../../MonthDay/types';
import type { MonthDaySearchOptions } from '../getNextMonthDay/types';
import type { CalendarDate } from '../types';

/**
 * 日付の前のその月日の日付（「この前の誕生日」）
 * 日付がその月日のときは1年前を返す。`inclusive: true` なら日付そのものを返す。
 * 2月29日は、うるう年でない年にはデフォルトで2月28日として探す（`{ leapDay: 'mar1' }` で3月1日）
 * @param date 基準の日付
 * @param monthDay 月日
 * @param options オプション
 * @returns 前のその月日の日付
 * @throws {RangeError} オプションが正しくない場合や、0001年1月1日より前になる場合
 */
export default function getPreviousMonthDay(
  date: CalendarDate,
  monthDay: MonthDay,
  options: MonthDaySearchOptions = {},
): CalendarDate {
  return findMonthDay(toParts(date), monthDay, options, -1);
}
