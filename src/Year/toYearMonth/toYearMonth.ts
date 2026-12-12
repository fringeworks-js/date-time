import { assertOrdinal, assertYearNumber } from '../../_internal/_fiscal';
import type { Month } from '../../_internal/_types';
import { YEAR } from '../../_internal/_year';
import { fromYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../../YearMonth/types';
import type { Year } from '../types';

/**
 * 年のある月を、年月にする
 * @param year 年
 * @param month 月（1〜12）
 * @returns 年月
 * @throws {RangeError} 年・月が正しくない場合
 */
export default function toYearMonth(year: Year, month: Month): YearMonth {
  assertYearNumber(year, YEAR);
  assertOrdinal(month, 'month', 12);
  return fromYearMonthParts({ year, month });
}
