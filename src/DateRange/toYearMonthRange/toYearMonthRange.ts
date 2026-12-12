import { toParts } from '../../_internal/_calendarDate';
import {
  getMonthNumberOf,
  validateClosingDay,
} from '../../_internal/_closingDay';
import { YEAR_MONTH_RANGE } from '../../_internal/_range';
import {
  fromMonthNumberChecked,
  fromYearMonthParts,
} from '../../_internal/_yearMonth';
import type { ClosingDayOptions } from '../../types';
import type { YearMonth } from '../../YearMonth/types';
import type {
  Bounded as BoundedYearMonthRange,
  YearMonthRange,
} from '../../YearMonthRange/types';
import type { Bounded, DateRange } from '../types';

/**
 * 日付の範囲がかかる月の範囲（`2026-04-15〜2026-06-10` は `2026-04〜2026-06`）
 * `closingDay` を渡すと、締めの期間で何月分かを数える。開いた端は開いたまま
 * @param range 日付の範囲
 * @param options 締め日のオプション
 * @returns 年月の範囲
 * @throws {RangeError} 締め日で 9999年12月より後の月になる場合
 */
function toYearMonthRange(
  range: Bounded,
  options?: ClosingDayOptions,
): BoundedYearMonthRange;
function toYearMonthRange(
  range: DateRange,
  options?: ClosingDayOptions,
): YearMonthRange;
function toYearMonthRange(
  range: DateRange,
  options: ClosingDayOptions = {},
): YearMonthRange {
  const closingDay = validateClosingDay(options);
  const toYearMonth = (date: NonNullable<DateRange['start']>): YearMonth =>
    fromYearMonthParts(
      fromMonthNumberChecked(
        getMonthNumberOf(toParts(date), closingDay),
        YEAR_MONTH_RANGE,
      ),
    );
  return {
    start: range.start === null ? null : toYearMonth(range.start),
    end: range.end === null ? null : toYearMonth(range.end),
  };
}

export default toYearMonthRange;
