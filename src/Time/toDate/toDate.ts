import { timeToDate } from '../../_internal/_timeDate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Time } from '../types';

/**
 * 時刻を、ローカルの `Date` にする
 * 時刻だけを `Intl.DateTimeFormat` などで書式化するときに使う。
 * 日付を省くと 1970-01-01（どのタイムゾーンでも時計が飛ばない日）を使う。
 * 日付を渡したとき、夏時間で時計が飛ぶ時刻は後ろへずれる
 * @param time 時刻
 * @param date 日付
 * @returns ローカルの `Date`
 */
export default function toDate(time: Time, date?: CalendarDate): Date {
  return timeToDate(time, date, false);
}
