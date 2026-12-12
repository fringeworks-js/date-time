import { toDayNumberOf } from '../../_internal/_calendarDate';
import {
  DAY_SECONDS,
  fromSecondNumberChecked,
} from '../../_internal/_dateTime';
import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Bounded as BoundedDateTimeRange } from '../../DateTimeRange/types';
import type { TimeRange } from '../types';

/**
 * 時刻の範囲を、ある日の日時の範囲にする
 * 日をまたげば終わりは翌日（22:00〜02:00 と 12/3 は `2026-12-03T22:00:00`〜`2026-12-04T02:00:00`）。
 * 開いた始まりはその日の0時、開いた終わりは翌日の0時
 * @param range 時刻の範囲
 * @param date 始まりの日付
 * @returns 日時の範囲
 * @throws {RangeError} 9999年12月31日より後になる場合
 */
export default function toDateTimeRange(
  range: TimeRange,
  date: CalendarDate,
): BoundedDateTimeRange {
  const base = toDayNumberOf(date) * DAY_SECONDS;
  const [start, end] = toExtendedSeconds(range);
  return {
    start: fromSecondNumberChecked(base + start),
    end: fromSecondNumberChecked(base + end),
  };
}
