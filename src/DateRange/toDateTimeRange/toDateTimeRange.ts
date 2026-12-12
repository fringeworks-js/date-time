import { toDayNumberOf } from '../../_internal/_calendarDate';
import { nextDateOf } from '../../_internal/_rangeDate';
import type { DateTime } from '../../DateTime/types';
import type {
  Bounded as BoundedDateTimeRange,
  DateTimeRange,
} from '../../DateTimeRange/types';
import type { Bounded, DateRange } from '../types';

/**
 * 日付の範囲を、日時の範囲（終わりを含まない）にする（`DateTimeRange.toDateRange` の逆）
 * `12/1〜12/7` は `2026-12-01T00:00:00`〜`2026-12-08T00:00:00`（終わりの次の日の0時）。開いた端は開いたまま
 * @param range 日付の範囲
 * @returns 日時の範囲
 * @throws {RangeError} 終わりが 9999-12-31 の場合
 */
function toDateTimeRange(range: Bounded): BoundedDateTimeRange;
function toDateTimeRange(range: DateRange): DateTimeRange;
function toDateTimeRange(range: DateRange): DateTimeRange {
  return {
    start:
      range.start === null ? null : (`${range.start}T00:00:00` as DateTime),
    end:
      range.end === null
        ? null
        : (`${nextDateOf(toDayNumberOf(range.end), 'DateTimeRange')}T00:00:00` as DateTime),
  };
}

export default toDateTimeRange;
