import { toMonthNumber, toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 2つの年月の間の月数（`end - start`）
 *
 * `end` が `start` より前なら負の数になる。
 * @param start 開始の年月
 * @param end 終了の年月
 * @returns 月数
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
