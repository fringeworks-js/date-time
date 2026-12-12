import { toDayNumberOf } from '../../_internal/_calendarDate';
import { getWeekOfChecked } from '../../_internal/_week';
import type { Week } from '../../Week/types';
import type { CalendarDate } from '../types';

/**
 * 日付がどの ISO の週か（`'2026-W49'`）
 * `Week.fromCalendarDate` と同じ
 * @param date 日付
 * @returns 週
 * @throws {RangeError} 週の年が 0001〜9999 を外れる場合（9999年12月31日の週など）
 */
export default function toWeek(date: CalendarDate): Week {
  return getWeekOfChecked(toDayNumberOf(date));
}
