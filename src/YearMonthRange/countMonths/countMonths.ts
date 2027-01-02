import { assertBounded, YEAR_MONTH_RANGE } from '../../_internal/_range';
import { toMonthNumber, toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../../YearMonth/types';
import type { YearMonthRange } from '../types';

/**
 * 範囲の月数（両端を含む。2026-04〜2027-03 は 12）
 * @param range 年月の範囲
 * @returns 月数
 * @throws {RangeError} 開始または終了のない範囲の場合
 */
export default function countMonths(range: YearMonthRange): number {
  assertBounded(range, YEAR_MONTH_RANGE);
  return (
    toMonthNumber(toYearMonthParts(range.end as YearMonth)) -
    toMonthNumber(toYearMonthParts(range.start as YearMonth)) +
    1
  );
}
