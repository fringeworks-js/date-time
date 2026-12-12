import { combineDateTime } from '../../_internal/_combine';
import type { DateTime } from '../../DateTime/types';
import type { Time } from '../../Time/types';
import type { CalendarDate } from '../types';

/**
 * 日付を時刻と組み合わせて、日時にする（`Time.toDateTime(time, date)` と同じ）
 * その日の始まりは `CalendarDate.toDateTime(date, '00:00:00')` で書ける
 * @param date 日付
 * @param time 時刻
 * @returns 日時
 */
export default function toDateTime(date: CalendarDate, time: Time): DateTime {
  return combineDateTime(date, time);
}
