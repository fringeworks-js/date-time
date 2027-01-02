import {
  getMonthNumberOf,
  validateClosingDay,
} from '../../_internal/_closingDay';
import type { LinearValue } from '../../_internal/_values';
import { readLinearValue } from '../../_internal/_values';
import { toMonthNumber, toYearMonthParts } from '../../_internal/_yearMonth';
import type { ClosingDayOptions } from '../../types';
import type { YearMonthRange } from '../types';

/**
 * 年月・日付・日時が範囲に含まれるかどうか（両端を含む）
 *
 * `closingDay` を指定すると、日付・日時は締め日を基準にした月で判定する（`YearMonth.contains` と同じ）。年月は締め日の影響を受けない。
 * @param range 年月の範囲
 * @param value 年月・日付・日時
 * @param options 締め日のオプション
 * @returns 含まれていれば `true`
 */
export default function contains(
  range: YearMonthRange,
  value: LinearValue,
  options: ClosingDayOptions = {},
): boolean {
  const closingDay = validateClosingDay(options);
  const parts = readLinearValue(value);
  const monthNumber =
    parts.precision === 'month'
      ? toMonthNumber(parts)
      : getMonthNumberOf(parts, closingDay);
  return (
    (range.start === null ||
      toMonthNumber(toYearMonthParts(range.start)) <= monthNumber) &&
    (range.end === null ||
      monthNumber <= toMonthNumber(toYearMonthParts(range.end)))
  );
}
