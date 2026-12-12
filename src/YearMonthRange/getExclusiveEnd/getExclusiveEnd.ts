import { YEAR_MONTH_RANGE } from '../../_internal/_range';
import {
  fromMonthNumberChecked,
  fromYearMonthParts,
  toMonthNumber,
  toYearMonthParts,
} from '../../_internal/_yearMonth';
import type { YearMonth } from '../../YearMonth/types';
import type { Bounded, YearMonthRange } from '../types';

/**
 * 範囲の終わりの次の月（終わりを含まない比べ方に使う。`year_month < getExclusiveEnd(r)`）
 * @param range 年月の範囲
 * @returns 終わりの次の月。終わりが開いていれば `null`
 * @throws {RangeError} 終わりが 9999-12 の場合
 */
function getExclusiveEnd(range: Bounded): YearMonth;
function getExclusiveEnd(range: YearMonthRange): YearMonth | null;
function getExclusiveEnd(range: YearMonthRange): YearMonth | null {
  return range.end === null
    ? null
    : fromYearMonthParts(
        fromMonthNumberChecked(
          toMonthNumber(toYearMonthParts(range.end)) + 1,
          YEAR_MONTH_RANGE,
        ),
      );
}

export default getExclusiveEnd;
