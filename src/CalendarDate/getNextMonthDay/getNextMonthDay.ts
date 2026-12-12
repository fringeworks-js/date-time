import { toParts } from '../../_internal/_calendarDate';
import { findMonthDay } from '../../_internal/_monthDaySearch';
import type { MonthDay } from '../../MonthDay/types';
import type { CalendarDate } from '../types';
import type { MonthDaySearchOptions } from './types';

/**
 * 日付の次のその月日の日付（「次の誕生日」）
 * 日付がその月日のときは1年後を返す。`inclusive: true` なら日付そのものを返す。
 * 2月29日は、うるう年でない年にはデフォルトで2月28日として探す（`{ leapDay: 'mar1' }` で3月1日）
 * @param date 基準の日付
 * @param monthDay 月日
 * @param options オプション
 * @returns 次のその月日の日付
 * @throws {RangeError} オプションが正しくない場合や、9999年12月31日より後になる場合
 */
export default function getNextMonthDay(
  date: CalendarDate,
  monthDay: MonthDay,
  options: MonthDaySearchOptions = {},
): CalendarDate {
  return findMonthDay(toParts(date), monthDay, options, 1);
}
