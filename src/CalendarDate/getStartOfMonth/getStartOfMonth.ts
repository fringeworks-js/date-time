import { fromParts, toParts } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 日付が属する月の1日
 * @param date 日付
 * @returns その月の1日
 */
export default function getStartOfMonth(date: CalendarDate): CalendarDate {
  const { year, month } = toParts(date);
  return fromParts({ year, month, day: 1 });
}
