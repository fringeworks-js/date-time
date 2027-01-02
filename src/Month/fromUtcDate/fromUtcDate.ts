import { readDate } from '../../_internal/_date';
import { MONTH } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * `Date` の UTC での月
 *
 * `Date#getUTCMonth()` と異なり、1 から数える。
 * @param date `Date`
 * @returns 月
 * @throws {RangeError} 不正な `Date` の場合や、0001〜9999 年に収まらない場合
 */
export default function fromUtcDate(date: Date): Month {
  return readDate(date, true, MONTH).month as Month;
}
