import { readDate } from '../../_internal/_date';
import { fromMonthDayParts, MONTH_DAY } from '../../_internal/_monthDay';
import type { MonthDay } from '../types';

/**
 * `Date` の UTC の月日
 * @param date `Date`
 * @returns 月日
 * @throws {RangeError} 正しくない `Date` や、0001〜9999 年を外れる場合
 */
export default function fromUtcDate(date: Date): MonthDay {
  return fromMonthDayParts(readDate(date, true, MONTH_DAY));
}
