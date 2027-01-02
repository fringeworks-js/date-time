import { DAY_SECONDS } from '../../_internal/_dateTime';
import { toBoundedSeconds } from '../../_internal/_dateTimeRange';
import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { Duration } from '../../Duration/types';
import type { TimeRange } from '../../TimeRange/types';
import type { DateTimeRange } from '../types';

/**
 * 範囲のうち、毎日の時間帯に含まれる部分の長さ（ミリ秒）
 *
 * 「シフトのうち深夜（22:00〜05:00）の時間」を求めるときなどに使う。
 * `2026-12-03T20:00:00`〜`2026-12-04T06:00:00` と 22:00〜05:00 なら7時間（25200000）。
 * @param range 日時の範囲
 * @param timeRange 毎日の時間帯
 * @returns 時間の長さ（ミリ秒）
 * @throws {RangeError} 開始または終了のない範囲の場合
 */
export default function getDurationInTimeRange(
  range: DateTimeRange,
  timeRange: TimeRange,
): Duration {
  const [start, end] = toBoundedSeconds(range);
  const [bandStart, bandEnd] = toExtendedSeconds(timeRange);
  // 時間帯は前の日に始まって当日にかかることがあるので、前の日から数える
  const firstDay = Math.floor(start / DAY_SECONDS) - 1;
  const lastDay = Math.floor(end / DAY_SECONDS);
  let total = 0;
  for (let day = firstDay; day <= lastDay; day += 1) {
    const base = day * DAY_SECONDS;
    const overlap =
      Math.min(end, base + bandEnd) - Math.max(start, base + bandStart);
    if (overlap > 0) {
      total += overlap;
    }
  }
  return total * 1000;
}
