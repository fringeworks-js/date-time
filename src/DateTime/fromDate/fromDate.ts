import { DATE_TIME, fromWallClockChecked } from '../../_internal/_dateTime';
import { createInvalidValueError } from '../../_internal/_errors';
import { LOCAL_TIME_ZONE, getWallClock } from '../../_internal/_wallClock';
import type { TimeZoneOptions } from '../../types';
import type { DateTime } from '../types';

/**
 * `Date`（瞬間）を、ある場所の壁時計の日時として読む
 * `timeZone` を省くとローカル。1秒より細かい値は切り捨てる
 * @param date `Date`
 * @param options どの場所の壁時計で読むか
 * @returns 日時
 * @throws {RangeError} 正しくない `Date` や、範囲を外れる場合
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
