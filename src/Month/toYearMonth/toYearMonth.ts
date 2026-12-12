import { assertYearNumber } from '../../_internal/_fiscal';
import { assertMonth } from '../../_internal/_month';
import { YEAR } from '../../_internal/_year';
import { fromYearMonthParts } from '../../_internal/_yearMonth';
import type { Year } from '../../Year/types';
import type { YearMonth } from '../../YearMonth/types';
import type { Month } from '../types';

/**
 * 月を、ある年の年月にする（`Year.toYearMonth(year, month)` と同じ）
 * @param month 月
 * @param year 年
 * @returns 年月
 * @throws {RangeError} 月・年が正しくない場合
 */
export default function toYearMonth(month: Month, year: Year): YearMonth {
  assertMonth(month);
  assertYearNumber(year, YEAR);
  return fromYearMonthParts({ year, month });
}
