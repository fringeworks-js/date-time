import { toParts } from '../../_internal/_calendarDate';
import { createUtcDate } from '../../_internal/_date';
import type { CalendarDate } from '../types';

/**
 * 日付の0時を表す、UTC の `Date` に変換する
 *
 * `Intl.DateTimeFormat` に `timeZone: 'UTC'` を指定して書式化するときなど、UTC で扱う処理に渡すときに使う。
 * @param date 日付
 * @returns UTC の0時の `Date`
 */
export default function toUtcDate(date: CalendarDate): Date {
  return createUtcDate(toParts(date));
}
