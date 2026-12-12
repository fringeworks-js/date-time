import { normalizeDayOfWeek } from '../../_internal/_dayOfWeek';
import type { DayOfWeek } from '../../_internal/_types';
import { getDateOfWeek, toWeekParts } from '../../_internal/_week';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Week } from '../types';

/**
 * 週の中のその曜日の日付
 * @param week 週
 * @param dayOfWeek 曜日（ISO 8601 の 1〜7。日曜は `0` も受け付ける）
 * @returns 日付
 * @throws {RangeError} 正しくない曜日を渡した場合や、0001〜9999 年を外れる場合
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
