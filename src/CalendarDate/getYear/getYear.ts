import { toParts } from '../../_internal/_calendarDate';
import type { Year } from '../../Year/types';
import type { CalendarDate } from '../types';

/**
 * 日付から年を取得する
 * @param date 日付
 * @returns 年
 */
export default function getYear(date: CalendarDate): Year {
  return toParts(date).year;
}
