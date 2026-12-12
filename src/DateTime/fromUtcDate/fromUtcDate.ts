import { DATE_TIME, fromWallClockChecked } from '../../_internal/_dateTime';
import { createInvalidValueError } from '../../_internal/_errors';
import type { DateTime } from '../types';

/**
 * `Date` を、UTC の日時として読む
 * 1秒より細かい値は切り捨てる
 * @param date `Date`
 * @returns 日時
 * @throws {RangeError} 正しくない `Date` や、範囲を外れる場合
 */
export default function fromUtcDate(date: Date): DateTime {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw createInvalidValueError(DATE_TIME, date, 'a valid Date');
  }
  return fromWallClockChecked({
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes(),
    second: date.getUTCSeconds(),
  });
}
