import { normalizeDayOfWeek } from '../../_internal/_dayOfWeek';
import { getDateOfWeek, toWeekParts } from '../../_internal/_week';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DayOfWeek } from '../../DayOfWeek/types';
import type { Week } from '../types';

/**
 * 曜日を指定して、その週の日付にする
 * @param week 週
 * @param dayOfWeek 曜日（ISO 8601 の 1〜7。日曜は `0` も受け付ける）
 * @returns 日付
 * @throws {RangeError} 曜日が不正な場合や、0001〜9999 年に収まらない場合
 */
export default function toCalendarDate(
  week: Week,
  dayOfWeek: DayOfWeek | 0,
): CalendarDate {
  return getDateOfWeek(
    toWeekParts(week),
    normalizeDayOfWeek(dayOfWeek, 'dayOfWeek'),
  );
}
