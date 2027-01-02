import { toDayNumberOf } from '../../_internal/_calendarDate';
import { getWeekOfChecked } from '../../_internal/_week';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Week } from '../types';

/**
 * 日付が属する週
 *
 * `CalendarDate.toWeek` と同じ。
 * @param date 日付
 * @returns 週
 * @throws {RangeError} 週の年が 0001〜9999 に収まらない場合（0001年1月1日より前・9999年12月31日の週）
 */
export default function fromCalendarDate(date: CalendarDate): Week {
  return getWeekOfChecked(toDayNumberOf(date));
}
