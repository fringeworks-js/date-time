import { toDayNumberOf } from '../../_internal/_calendarDate';
import { getDayOfWeek as getDayOfWeekOf } from '../../_internal/_civil';
import type { DayOfWeek } from '../../DayOfWeek/types';
import type { CalendarDate } from '../types';

/**
 * 日付の曜日
 *
 * ISO 8601 の番号で、1 が月曜、7 が日曜（`Date#getDay()` では日曜が 0）。
 * @param date 日付
 * @returns 曜日（1〜7）
 */
export default function getDayOfWeek(date: CalendarDate): DayOfWeek {
  return getDayOfWeekOf(toDayNumberOf(date)) as DayOfWeek;
}
