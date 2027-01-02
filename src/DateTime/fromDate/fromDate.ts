import { DATE_TIME, fromWallClockChecked } from '../../_internal/_dateTime';
import { createInvalidValueError } from '../../_internal/_errors';
import { LOCAL_TIME_ZONE, getWallClock } from '../../_internal/_wallClock';
import type { TimeZoneOptions } from '../../types';
import type { DateTime } from '../types';

/**
 * `Date` を、指定したタイムゾーンの日時に変換する
 *
 * `timeZone` を省略するとローカルの日時になる。1秒未満は切り捨てる。
 * @param date `Date`
 * @param options 変換先のタイムゾーン
 * @returns 日時
 * @throws {RangeError} 不正な `Date` の場合や、範囲に収まらない場合
 */
export default function fromDate(
  date: Date,
  options: TimeZoneOptions = {},
): DateTime {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw createInvalidValueError(DATE_TIME, date, 'a valid Date');
  }
  return fromWallClockChecked(
    getWallClock(date, options.timeZone ?? LOCAL_TIME_ZONE),
  );
}
