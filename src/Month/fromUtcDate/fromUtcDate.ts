import { readDate } from '../../_internal/_date';
import { MONTH } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * `Date` の UTC の月
 * `Date#getUTCMonth()` と違い、1 から数える
 * @param date `Date`
 * @returns 月
 * @throws {RangeError} 正しくない `Date` や、0001〜9999 年を外れる場合
 */
export default function fromUtcDate(date: Date): Month {
  return readDate(date, true, MONTH).month as Month;
}
