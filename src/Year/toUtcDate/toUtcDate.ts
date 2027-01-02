import { createUtcDate } from '../../_internal/_date';
import { assertYearNumber } from '../../_internal/_fiscal';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';

/**
 * 年の1月1日の0時を表す、UTC の `Date` に変換する
 * @param year 年
 * @returns 1月1日の UTC の0時の `Date`
 * @throws {RangeError} 1〜9999 の整数でない場合
 */
export default function toUtcDate(year: Year): Date {
  assertYearNumber(year, YEAR);
  return createUtcDate({ year, month: 1, day: 1 });
}
