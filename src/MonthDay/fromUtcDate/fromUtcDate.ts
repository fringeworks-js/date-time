import { readDate } from '../../_internal/_date';
import { fromMonthDayParts, MONTH_DAY } from '../../_internal/_monthDay';
import type { MonthDay } from '../types';

/**
 * `Date` の UTC での月日
 * @param date `Date`
 * @returns 月日
 * @throws {RangeError} 不正な `Date` の場合や、0001〜9999 年に収まらない場合
 */
export default function fromUtcDate(date: Date): MonthDay {
  return fromMonthDayParts(readDate(date, true, MONTH_DAY));
}
