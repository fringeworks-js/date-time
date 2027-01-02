import { fromWallClockChecked } from '../../_internal/_dateTime';
import { LOCAL_TIME_ZONE, getWallClock } from '../../_internal/_wallClock';
import type { DateTime } from '../../DateTime/types';
import type { TimeZoneOptions } from '../../types';
import type { Instant } from '../types';

/**
 * タイムスタンプを、指定したタイムゾーンの日時に変換する（`DateTime.from(i, { timeZone })` と同じ）
 *
 * `timeZone` を省略するとローカルの日時になる（`DateTime.fromDate` と同じ）。1秒未満は切り捨てる。
 * @param instant タイムスタンプ
 * @param options 変換先のタイムゾーン
 * @returns 日時
 * @throws {RangeError} タイムゾーン名が不正な場合や、0001〜9999 年に収まらない場合
 */
export default function toDateTime(
  instant: Instant,
  options: TimeZoneOptions = {},
): DateTime {
  return fromWallClockChecked(
    getWallClock(new Date(instant), options.timeZone ?? LOCAL_TIME_ZONE),
  );
}
