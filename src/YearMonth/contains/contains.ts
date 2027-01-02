import {
  getMonthNumberOf,
  validateClosingDay,
} from '../../_internal/_closingDay';
import type { LinearValue } from '../../_internal/_values';
import { readLinearValue } from '../../_internal/_values';
import { toMonthNumber, toYearMonthParts } from '../../_internal/_yearMonth';
import type { ClosingDayOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 日付・日時・年月が月に含まれるかどうか
 *
 * 日時は日付の部分で判定する（日付が変わる時刻を考慮するときは、`DateTime.toCalendarDate` で日付に変換してから渡す）。
 * `closingDay` を指定すると、日付・日時は締め日を基準にした期間で判定する（20日締めの12月分は、11月21日〜12月20日）。
 * 年月は、同じ月かどうかを返す。
 * @param yearMonth 年月
 * @param value 日付・日時・年月
 * @param options 締め日のオプション
 * @returns 含まれていれば `true`
 */
export default function contains(
  yearMonth: YearMonth,
  value: LinearValue,
  options: ClosingDayOptions = {},
): boolean {
  const closingDay = validateClosingDay(options);
  const parts = readLinearValue(value);
  const monthNumber =
    parts.precision === 'month'
      ? toMonthNumber(parts)
      : getMonthNumberOf(parts, closingDay);
  return monthNumber === toMonthNumber(toYearMonthParts(yearMonth));
}
