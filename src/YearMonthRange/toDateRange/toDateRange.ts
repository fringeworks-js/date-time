import { fromDayNumberChecked } from '../../_internal/_calendarDate';
import {
  getRangeDayNumbers,
  validateClosingDay,
} from '../../_internal/_closingDay';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type {
  Bounded as BoundedDateRange,
  DateRange,
} from '../../DateRange/types';
import type { ClosingDayOptions } from '../../types';
import type { Bounded, YearMonthRange } from '../types';

/**
 * 年月の範囲を、日付の範囲に変換する
 *
 * `2026-04〜2027-03` は `2026-04-01〜2027-03-31`。`closingDay: 20` を指定すると、締め日を基準にした `2026-03-21〜2027-03-20` になる。
 * `null` はそのまま残す。
 * @param range 年月の範囲
 * @param options 締め日のオプション
 * @returns 日付の範囲
 * @throws {RangeError} 締め日を基準にした期間の開始が 0001年1月1日より前になる場合
 */
function toDateRange(
  range: Bounded,
  options?: ClosingDayOptions,
): BoundedDateRange;
function toDateRange(
  range: YearMonthRange,
  options?: ClosingDayOptions,
): DateRange;
function toDateRange(
  range: YearMonthRange,
  options: ClosingDayOptions = {},
): DateRange {
  const closingDay = validateClosingDay(options);
  return {
    start:
      range.start === null
        ? null
        : fromDayNumberChecked(
            getRangeDayNumbers(toYearMonthParts(range.start), closingDay).start,
          ),
    end:
      range.end === null
        ? null
        : fromDayNumberChecked(
            getRangeDayNumbers(toYearMonthParts(range.end), closingDay).end,
          ),
  };
}

export default toDateRange;
