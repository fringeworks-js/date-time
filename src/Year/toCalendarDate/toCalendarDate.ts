import { fromParts } from '../../_internal/_calendarDate';
import { assertYearNumber } from '../../_internal/_fiscal';
import {
  resolveMonthDay,
  toMonthDayParts,
  validateLeapDay,
} from '../../_internal/_monthDay';
import { YEAR } from '../../_internal/_year';
import type { CalendarDate } from '../../CalendarDate/types';
import type { MonthDay } from '../../MonthDay/types';
import type { LeapDayOptions } from '../../types';
import type { Year } from '../types';

/**
 * 年のある月日を、日付にする（`MonthDay.toCalendarDate(monthDay, year)` と同じ）
 * 2月29日は、うるう年でない年にはデフォルトで2月28日にする（Temporal と同じ）。`{ leapDay: 'mar1' }` で3月1日になる
 * @param year 年
 * @param monthDay 月日
 * @param options 2月29日の扱い
 * @returns 日付
 * @throws {RangeError} 年・オプションが正しくない場合
 */
export default function toCalendarDate(
  year: Year,
  monthDay: MonthDay,
  options: LeapDayOptions = {},
): CalendarDate {
  assertYearNumber(year, YEAR);
  const leapDay = validateLeapDay(options);
  return fromParts(resolveMonthDay(toMonthDayParts(monthDay), year, leapDay));
}
