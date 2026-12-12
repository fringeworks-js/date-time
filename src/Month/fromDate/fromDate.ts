import { readDate } from '../../_internal/_date';
import { MONTH } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * `Date` のローカルの月
 * `Date#getMonth()` と違い、1 から数える
 * @param date `Date`
 * @returns 月
 * @throws {RangeError} 正しくない `Date` や、0001〜9999 年を外れる場合
 */
export default function fromDate(date: Date): Month {
  return readDate(date, false, MONTH).month as Month;
}
