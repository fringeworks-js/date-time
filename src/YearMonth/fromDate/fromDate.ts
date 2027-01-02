import { readDate } from '../../_internal/_date';
import { fromYearMonthParts, YEAR_MONTH } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * `Date` のローカルでの年月
 * @param date `Date`
 * @returns 年月
 * @throws {RangeError} 不正な `Date` の場合や、0001〜9999 年に収まらない場合
 */
export default function fromDate(date: Date): YearMonth {
  return fromYearMonthParts(readDate(date, false, YEAR_MONTH));
}
