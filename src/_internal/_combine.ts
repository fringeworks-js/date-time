import type { CalendarDate } from '../CalendarDate/types';
import type { DateTime } from '../DateTime/types';
import type { Time } from '../Time/types';

/**
 * 日付と時刻を組み合わせて日時にする（確かめた値を受け取る）
 * @param date 日付
 * @param time 時刻
 */
export function combineDateTime(date: CalendarDate, time: Time): DateTime {
  return `${date}T${time}` as DateTime;
}
