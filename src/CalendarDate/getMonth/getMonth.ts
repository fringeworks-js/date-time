import type { Month } from '../../Month/types';
import { toParts } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 日付の月の数
 * `Date#getMonth()` と違い、1 から数える
 * @param date 日付
 * @returns 月（1〜12）
 */
export default function getMonth(date: CalendarDate): Month {
  return toParts(date).month as Month;
}
