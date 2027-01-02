import { fromDayNumberChecked } from '../../_internal/_calendarDate';
import {
  getRangeDayNumbers,
  validateClosingDay,
} from '../../_internal/_closingDay';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { Bounded as BoundedDateRange } from '../../DateRange/types';
import type { ClosingDayOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 年月の日付の範囲（両端を含む）
 *
 * `closingDay` を指定すると、締め日を基準にした期間になる（20日締めの12月分は、11月21日〜12月20日）。
 * @param yearMonth 年月
 * @param options 締め日のオプション
 * @returns `{ start, end }`（両端を含む）
 * @throws {RangeError} 締め日を基準にした期間の開始が 0001年1月1日より前になる場合
 */
export default function getRange(
  yearMonth: YearMonth,
  options: ClosingDayOptions = {},
): BoundedDateRange {
  const { start, end } = getRangeDayNumbers(
    toYearMonthParts(yearMonth),
    validateClosingDay(options),
  );
  return { start: fromDayNumberChecked(start), end: fromDayNumberChecked(end) };
}
