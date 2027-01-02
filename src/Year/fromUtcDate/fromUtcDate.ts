import { readDate } from '../../_internal/_date';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';

/**
 * `Date` の UTC での年
 * @param date `Date`
 * @returns 年
 * @throws {RangeError} 不正な `Date` の場合や、0001〜9999 年に収まらない場合
 */
export default function fromUtcDate(date: Date): Year {
  return readDate(date, true, YEAR).year;
}
