import {
  fromDayNumberChecked,
  toDayNumberOf,
} from '../../_internal/_calendarDate';
import type { CalendarDate } from '../../CalendarDate/types';
import type {
  Bounded as BoundedDateRange,
  DateRange,
} from '../../DateRange/types';
import type { Bounded, DateTimeRange } from '../types';

/**
 * 日時の範囲に含まれる日付の範囲（`DateRange.toDateTimeRange` の逆）
 *
 * `12/3 20:00〜12/4 06:00` は `12/3〜12/4`。終了がちょうど0時なら前日まで（`12/3 20:00〜12/4 00:00` は `12/3〜12/3`）。
 * 長さ0の範囲は開始日だけになる。`null` はそのまま残す。
 * @param range 日時の範囲
 * @returns 日付の範囲
 */
function toDateRange(range: Bounded): BoundedDateRange;
function toDateRange(range: DateTimeRange): DateRange;
function toDateRange(range: DateTimeRange): DateRange {
  const start =
    range.start === null ? null : (range.start.slice(0, 10) as CalendarDate);
  if (range.end === null) {
    return { start, end: null };
  }
  let end = range.end.slice(0, 10) as CalendarDate;
  if (range.end.endsWith('T00:00:00') && range.end !== range.start) {
    end = fromDayNumberChecked(toDayNumberOf(end) - 1);
  }
  return { start, end };
}

export default toDateRange;
