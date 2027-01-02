import { readDate } from '../../_internal/_date';
import { MONTH } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * `Date` のローカルでの月
 *
 * `Date#getMonth()` と異なり、1 から数える。
 * @param date `Date`
 * @returns 月
 * @throws {RangeError} 不正な `Date` の場合や、0001〜9999 年に収まらない場合
 */
export default function fromDate(date: Date): Month {
  return readDate(date, false, MONTH).month as Month;
}
