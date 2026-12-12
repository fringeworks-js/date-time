import { toParts } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 日付の年の数
 * @param date 日付
 * @returns 年
 */
export default function getYear(date: CalendarDate): number {
  return toParts(date).year;
}
