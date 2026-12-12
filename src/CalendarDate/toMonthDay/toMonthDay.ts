import { toParts } from '../../_internal/_calendarDate';
import { fromMonthDayParts } from '../../_internal/_monthDay';
import type { MonthDay } from '../../MonthDay/types';
import type { CalendarDate } from '../types';

/**
 * 日付の月日（`MonthDay.fromCalendarDate` と同じ）
 * @param date 日付
 * @returns 月日
 */
export default function toMonthDay(date: CalendarDate): MonthDay {
  return fromMonthDayParts(toParts(date));
}
