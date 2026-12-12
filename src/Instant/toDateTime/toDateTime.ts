import { fromWallClockChecked } from '../../_internal/_dateTime';
import { LOCAL_TIME_ZONE, getWallClock } from '../../_internal/_wallClock';
import type { DateTime } from '../../DateTime/types';
import type { TimeZoneOptions } from '../../types';
import type { Instant } from '../types';

/**
 * 瞬間を、ある場所の壁時計の日時にする（`DateTime.from(i, { timeZone })` と同じ）
 * `timeZone` を省くとローカル（`DateTime.fromDate` と同じ）。1秒より細かい値は切り捨てる
 * @param instant 瞬間
 * @param options どの場所の壁時計で読むか
 * @returns 日時
 * @throws {RangeError} タイムゾーンの名前が正しくない場合や、0001〜9999 年を外れる場合
 */
export default function toDateTime(
  instant: Instant,
  options: TimeZoneOptions = {},
): DateTime {
  return fromWallClockChecked(
    getWallClock(new Date(instant), options.timeZone ?? LOCAL_TIME_ZONE),
  );
}
