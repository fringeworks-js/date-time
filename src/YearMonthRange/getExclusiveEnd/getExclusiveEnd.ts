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
 * 範囲の終了の翌月（終了の月を含まない条件で比較するときに使う。`year_month < getExclusiveEnd(r)`）
 * @param range 年月の範囲
 * @returns 終了の翌月。終了のない範囲では `null`
 * @throws {RangeError} 終了が 9999-12 の場合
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
