import type { CalendarDate } from '../CalendarDate/types';
import type { Time } from '../Time/types';
import { toParts } from './_calendarDate';
import { createInvalidValueError } from './_errors';
import { TIME, formatTime, toTimeParts } from './_time';

/**
 * 日付を省いたときに使う日付
 * 1970年1月1日は、どのタイムゾーンでも時計が飛んだり重なったりしない（`Intl` の全タイムゾーンで確かめた）。
 * UTC なら `getTime()` が0時からのミリ秒になる
 */
const DEFAULT_DATE = { year: 1970, month: 1, day: 1 };

/**
 * 時刻を `Date` にする
 * @param time 時刻
 * @param date 日付（省くと 1970-01-01）
 * @param utc UTC にするか
 */
export function timeToDate(
  time: Time,
  date: CalendarDate | undefined,
  utc: boolean,
): Date {
  const { year, month, day } =
    date === undefined ? DEFAULT_DATE : toParts(date);
  const { hour, minute, second } = toTimeParts(time);
  const result = new Date(0);
  if (utc) {
    result.setUTCFullYear(year, month - 1, day);
    result.setUTCHours(hour, minute, second, 0);
  } else {
    result.setFullYear(year, month - 1, day);
    result.setHours(hour, minute, second, 0);
  }
  return result;
}

/**
 * `Date` の時刻の部分を読む（1秒より細かい値は切り捨てる）
 * @param date `Date`
 * @param utc UTC で読むか
 */
export function timeFromDate(date: Date, utc: boolean): Time {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw createInvalidValueError(TIME, date, 'a valid Date');
  }
  return formatTime({
    hour: utc ? date.getUTCHours() : date.getHours(),
    minute: utc ? date.getUTCMinutes() : date.getMinutes(),
    second: utc ? date.getUTCSeconds() : date.getSeconds(),
  }) as Time;
}
