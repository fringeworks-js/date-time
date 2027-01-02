import { CALENDAR_DATE, fromParts } from '../../_internal/_calendarDate';
import { readDate } from '../../_internal/_date';
import type { CalendarDate } from '../types';

/**
 * `Date` の UTC での日付
 * @param date `Date`
 * @returns 日付
 * @throws {RangeError} 不正な `Date` の場合や、0001〜9999 年に収まらない場合
 */
export default function fromUtcDate(date: Date): CalendarDate {
  return fromParts(readDate(date, true, CALENDAR_DATE));
}
