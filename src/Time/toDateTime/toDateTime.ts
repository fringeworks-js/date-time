import { combineDateTime } from '../../_internal/_combine';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { Time } from '../types';

/**
 * 時刻を日付と組み合わせて、日時にする（`CalendarDate.toDateTime(date, time)` と同じ）
 * @param time 時刻
 * @param date 日付
 * @returns 日時
 */
export default function toDateTime(time: Time, date: CalendarDate): DateTime {
  return combineDateTime(date, time);
}
