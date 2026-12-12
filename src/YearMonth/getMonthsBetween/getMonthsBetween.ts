import { toMonthNumber, toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 2つの年月の月の差（`end - start`）
 * `end` が `start` より前なら負の数になる
 * @param start 始まりの年月
 * @param end 終わりの年月
 * @returns 月の差
 */
export default function getMonthsBetween(
  start: YearMonth,
  end: YearMonth,
): number {
  return (
    toMonthNumber(toYearMonthParts(end)) -
    toMonthNumber(toYearMonthParts(start))
  );
}
