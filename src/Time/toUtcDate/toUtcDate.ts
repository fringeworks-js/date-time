import { timeToDate } from '../../_internal/_timeDate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Time } from '../types';

/**
 * 時刻を、UTC の `Date` に変換する
 *
 * 日付を省略すると 1970-01-01 を使うので、`getTime()` が0時からのミリ秒になる。
 * @param time 時刻
 * @param date 日付
 * @returns UTC の `Date`
 */
export default function toUtcDate(time: Time, date?: CalendarDate): Date {
  return timeToDate(time, date, true);
}
