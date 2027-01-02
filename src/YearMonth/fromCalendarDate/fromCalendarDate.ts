import { toParts } from '../../_internal/_calendarDate';
import {
  getYearMonthOf,
  validateClosingDay,
} from '../../_internal/_closingDay';
import { fromYearMonthParts } from '../../_internal/_yearMonth';
import type { CalendarDate } from '../../CalendarDate/types';
import type { ClosingDayOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 日付が属する月
 *
 * `closingDay` を指定すると、締め日を基準にした月になる（20日締めなら、12月21日は1月分）。
 * `CalendarDate.toYearMonth` と同じ。
 * @param date 日付
 * @param options 締め日のオプション
 * @returns 年月
 * @throws {RangeError} 締め日を基準にした月が 9999年12月より後になる場合
 */
export default function fromCalendarDate(
  date: CalendarDate,
  options: ClosingDayOptions = {},
): YearMonth {
  return fromYearMonthParts(
    getYearMonthOf(toParts(date), validateClosingDay(options)),
  );
}
