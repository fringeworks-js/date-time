import { assertBounded, YEAR_MONTH_RANGE } from '../../_internal/_range';
import {
  fromMonthNumber,
  fromYearMonthParts,
  toMonthNumber,
  toYearMonthParts,
} from '../../_internal/_yearMonth';
import type { YearMonth } from '../../YearMonth/types';
import type { YearMonthRange } from '../types';

/**
 * 範囲の年月を、1か月ずつ順に返す（両端を含む）
 * @param range 年月の範囲
 * @returns 年月を返す generator
 * @throws {RangeError} 開始または終了のない範囲の場合
 */
export default function* iterate(
  range: YearMonthRange,
): Generator<YearMonth, void, undefined> {
  assertBounded(range, YEAR_MONTH_RANGE);
  const last = toMonthNumber(toYearMonthParts(range.end as YearMonth));
  for (
    let monthNumber = toMonthNumber(toYearMonthParts(range.start as YearMonth));
    monthNumber <= last;
    monthNumber += 1
  ) {
    yield fromYearMonthParts(fromMonthNumber(monthNumber));
  }
}
