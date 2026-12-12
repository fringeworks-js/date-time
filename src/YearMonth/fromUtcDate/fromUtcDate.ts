import { readDate } from '../../_internal/_date';
import { fromYearMonthParts, YEAR_MONTH } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * `Date` が UTC でどの月かを、年月にする
 * @param date `Date`
 * @returns 年月
 * @throws {RangeError} 正しくない `Date` や、0001〜9999 年を外れる場合
 */
export default function fromUtcDate(date: Date): YearMonth {
  return fromYearMonthParts(readDate(date, true, YEAR_MONTH));
}
