import { isLeapYear } from '../../_internal/_civil';
import { assertYearNumber } from '../../_internal/_fiscal';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';

/**
 * 年の日数
 * @param year 年
 * @returns 365 か 366（うるう年）
 * @throws {RangeError} 1〜9999 の整数でない場合
 */
export default function getDaysInYear(year: Year): number {
  assertYearNumber(year, YEAR);
  return isLeapYear(year) ? 366 : 365;
}
