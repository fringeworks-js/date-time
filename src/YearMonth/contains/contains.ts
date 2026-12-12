import { toParts } from '../../_internal/_calendarDate';
import {
  getMonthNumberOf,
  validateClosingDay,
} from '../../_internal/_closingDay';
import { toMonthNumber, toYearMonthParts } from '../../_internal/_yearMonth';
import type { CalendarDate } from '../../CalendarDate/types';
import type { ClosingDayOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 日付がその月に入っているか
 * `closingDay` を指定すると、締めの期間に入っているかになる（20日締めの12月分は、11月21日〜12月20日）
 * @param yearMonth 年月
 * @param date 日付
 * @param options 締め日のオプション
 * @returns 入っていれば `true`
 */
export default function contains(
  yearMonth: YearMonth,
  date: CalendarDate,
  options: ClosingDayOptions = {},
): boolean {
  return (
    getMonthNumberOf(toParts(date), validateClosingDay(options)) ===
    toMonthNumber(toYearMonthParts(yearMonth))
  );
}
