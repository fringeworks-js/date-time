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
 * 日付・日時・年月がその月に入っているか
 * 日時は日付の部分で判定する（1日の区切りを考えるときは `DateTime.toCalendarDate` で日付にしてから渡す）。
 * `closingDay` を指定すると、日付・日時は締めの期間に入っているかになる（20日締めの12月分は、11月21日〜12月20日）。
 * 年月は同じ月かを返す
 * @param yearMonth 年月
 * @param value 日付・日時・年月
 * @param options 締め日のオプション
 * @returns 入っていれば `true`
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
