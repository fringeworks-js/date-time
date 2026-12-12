import { toParts } from '../../_internal/_calendarDate';
import { createUtcDate } from '../../_internal/_date';
import type { CalendarDate } from '../types';

/**
 * 日付の0時の、UTC の `Date` にする
 * `Intl.DateTimeFormat` に `timeZone: 'UTC'` を付けて書式化するときなど、UTC で読む相手に渡すときに使う
 * @param date 日付
 * @returns UTC の0時の `Date`
 */
export default function toUtcDate(date: CalendarDate): Date {
  return createUtcDate(toParts(date));
}
