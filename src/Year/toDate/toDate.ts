import { createLocalDate } from '../../_internal/_date';
import { assertYearNumber } from '../../_internal/_fiscal';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';

/**
 * 年の1月1日の0時を表す、ローカルの `Date` に変換する
 *
 * `Intl.DateTimeFormat` などで年を書式化するときに使う。
 * @param year 年
 * @returns 1月1日のローカルの0時の `Date`
 * @throws {RangeError} 1〜9999 の整数でない場合
 */
export default function toDate(year: Year): Date {
  assertYearNumber(year, YEAR);
  return createLocalDate({ year, month: 1, day: 1 });
}
