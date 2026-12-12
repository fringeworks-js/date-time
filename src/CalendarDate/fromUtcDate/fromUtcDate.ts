import { CALENDAR_DATE, fromParts } from '../../_internal/_calendarDate';
import { readDate } from '../../_internal/_date';
import type { CalendarDate } from '../types';

/**
 * `Date` が UTC でどの日かを、日付にする
 * @param date `Date`
 * @returns 日付
 * @throws {RangeError} 正しくない `Date` や、0001〜9999 年を外れる場合
 */
export default function fromUtcDate(date: Date): CalendarDate {
  return fromParts(readDate(date, true, CALENDAR_DATE));
}
