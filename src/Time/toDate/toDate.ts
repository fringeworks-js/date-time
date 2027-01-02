import { timeToDate } from '../../_internal/_timeDate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Time } from '../types';

/**
 * 時刻を、ローカルの `Date` に変換する
 *
 * 時刻だけを `Intl.DateTimeFormat` などで書式化するときに使う。
 * 日付を省略すると 1970-01-01 を使う（どのタイムゾーンでも、夏時間の切り替えがない日）。
 * 渡した日付で、夏時間の開始のために存在しない時刻は後ろへずれる。
 * @param time 時刻
 * @param date 日付
 * @returns ローカルの `Date`
 */
export default function toDate(time: Time, date?: CalendarDate): Date {
  return timeToDate(time, date, false);
}
