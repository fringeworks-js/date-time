import { readDate } from '../../_internal/_date';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';

/**
 * `Date` の UTC の年
 * @param date `Date`
 * @returns 年
 * @throws {RangeError} 正しくない `Date` や、0001〜9999 年を外れる場合
 */
export default function fromUtcDate(date: Date): Year {
  return readDate(date, true, YEAR).year;
}
