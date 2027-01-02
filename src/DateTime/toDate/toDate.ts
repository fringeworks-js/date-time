import { toWallClock } from '../../_internal/_dateTime';
import { LOCAL_TIME_ZONE, fromWallClock } from '../../_internal/_wallClock';
import type { TimeZoneOptions } from '../../types';
import type { DateTime } from '../types';

/**
 * 日時を、指定したタイムゾーンの日時として `Date` に変換する
 *
 * `timeZone` を省略するとローカルの日時として扱う。
 * 夏時間の開始で存在しない時刻は後ろへずらし（ニューヨークの `02:30` は `03:30`）、終了で2回ある時刻は早い方にする（Temporal の `disambiguation: 'compatible'` と同じ）。
 * @param dateTime 日時
 * @param options 日時のタイムゾーン
 * @returns `Date`
 * @throws {RangeError} タイムゾーン名が不正な場合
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
