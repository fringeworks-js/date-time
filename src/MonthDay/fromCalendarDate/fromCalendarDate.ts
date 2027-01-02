import { toParts } from '../../_internal/_calendarDate';
import { fromMonthDayParts } from '../../_internal/_monthDay';
import type { CalendarDate } from '../../CalendarDate/types';
import type { MonthDay } from '../types';

/**
 * 日付から月日を取得する（`CalendarDate.toMonthDay` と同じ）
 * @param date 日付
 * @returns 月日
 */
export default function fromCalendarDate(date: CalendarDate): MonthDay {
  return fromMonthDayParts(toParts(date));
}
