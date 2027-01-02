import { fromDayNumberChecked } from '../../_internal/_calendarDate';
import {
  DAY_SECONDS,
  fromSecondNumberChecked,
} from '../../_internal/_dateTime';
import { toBoundedSeconds } from '../../_internal/_dateTimeRange';
import { validateDayStartHour } from '../../_internal/_dayBoundary';
import type { DateTimeRange } from '../types';
import type { DatePart, SplitByDateOptions } from './types';

/**
 * 範囲を日ごとに分ける（日別の集計に使う）
 *
 * 12/3 20:00〜12/4 06:00 は、12/3 の 20:00〜24:00 と 12/4 の 00:00〜06:00 になる。
 * `dayStartHour: 5` なら各日を5時〜翌5時として分け、05:00 までが 12/3 の分、05:00〜06:00 が 12/4 の分になる。
 * 長さ0の範囲は空の配列になる。
 * @param range 日時の範囲
 * @param options 日付が変わる時刻のオプション
 * @returns 日ごとの範囲の配列
 * @throws {RangeError} 開始または終了のない範囲の場合や、`dayStartHour` が不正な場合
 */
export default function splitByDate(
  range: DateTimeRange,
  options: SplitByDateOptions = {},
): DatePart[] {
  const offset = validateDayStartHour(options.dayStartHour) * 3600;
  const [start, end] = toBoundedSeconds(range);
  const parts: DatePart[] = [];
  if (start === end) {
    return parts;
  }
  for (
    let day = Math.floor((start - offset) / DAY_SECONDS);
    day * DAY_SECONDS + offset < end;
    day += 1
  ) {
    const dayStart = day * DAY_SECONDS + offset;
    parts.push({
      date: fromDayNumberChecked(day),
      range: {
        start: fromSecondNumberChecked(Math.max(start, dayStart)),
        end: fromSecondNumberChecked(Math.min(end, dayStart + DAY_SECONDS)),
      },
    });
  }
  return parts;
}
