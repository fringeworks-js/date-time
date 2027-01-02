import { isLeapYear as isLeapYearOf } from '../../_internal/_civil';
import { assertYearNumber } from '../../_internal/_fiscal';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';

/**
 * うるう年かどうか（4で割り切れ、100で割り切れない年。400で割り切れる年もうるう年）
 * @param year 年
 * @returns うるう年なら `true`
 * @throws {RangeError} 1〜9999 の整数でない場合
 */
export default function isLeapYear(year: Year): boolean {
  assertYearNumber(year, YEAR);
  return isLeapYearOf(year);
}
