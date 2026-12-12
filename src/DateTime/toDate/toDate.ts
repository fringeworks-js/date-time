import { toWallClock } from '../../_internal/_dateTime';
import { LOCAL_TIME_ZONE, fromWallClock } from '../../_internal/_wallClock';
import type { TimeZoneOptions } from '../../types';
import type { DateTime } from '../types';

/**
 * 日時を、ある場所の壁時計の日時として `Date`（瞬間）にする
 * `timeZone` を省くとローカル。夏時間で時計が飛ぶ時刻は後ろへずらし（ニューヨークの `02:30` は `03:30`）、
 * 重なる時刻は早い方にする（Temporal の `disambiguation: 'compatible'` と同じ）
 * @param dateTime 日時
 * @param options どの場所の壁時計の日時か
 * @returns `Date`
 * @throws {RangeError} タイムゾーンの名前が正しくない場合
 */
export default function toDate(
  dateTime: DateTime,
  options: TimeZoneOptions = {},
): Date {
  return fromWallClock(
    toWallClock(dateTime),
    options.timeZone ?? LOCAL_TIME_ZONE,
  );
}
