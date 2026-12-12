import {
  createInvalidValueError,
  describeValue,
} from '../../_internal/_errors';
import {
  INSTANT,
  fromEpochMillisecondsChecked,
} from '../../_internal/_instant';
import { readDateTimeFields } from '../../_internal/_parseDateTime';
import { fromWallClock, toInstant } from '../../_internal/_wallClock';
import type { TimeZoneOptions } from '../../types';
import type { Instant } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  'a Date, epoch milliseconds, { epochMilliseconds } or a date-time string with Z or a UTC offset (years 0001-9999)';

/**
 * エポックからのミリ秒を確かめる
 */
function _fromEpochMilliseconds(value: unknown, original: unknown): Instant {
  if (typeof value !== 'number' || !Number.isSafeInteger(value)) {
    throw createInvalidValueError(INSTANT, original, EXPECTED);
  }
  return fromEpochMillisecondsChecked(value);
}

/**
 * 日時の文字列を瞬間にする
 */
function _fromString(value: string, options: TimeZoneOptions): Instant {
  const { precision, wallClock, millisecond, offsetMinutes } =
    readDateTimeFields(value, { kind: INSTANT, expected: EXPECTED });
  if (precision !== 'second') {
    throw createInvalidValueError(INSTANT, value, EXPECTED);
  }
  if (offsetMinutes !== undefined) {
    return fromEpochMillisecondsChecked(
      toInstant(wallClock, offsetMinutes).getTime() + millisecond,
    );
  }
  if (options.timeZone === undefined) {
    throw new RangeError(
      `${describeValue(value)} has no time zone. Pass { timeZone } to read it as the wall-clock time of a place.`,
    );
  }
  return fromEpochMillisecondsChecked(
    fromWallClock(wallClock, options.timeZone, millisecond).getTime(),
  );
}

/**
 * 値を確かめて、瞬間にする
 *
 * - `Date`・エポックからのミリ秒（整数）・`{ epochMilliseconds }`（Temporal の `Instant`）
 * - `Z` 付き・オフセット付きの日時の文字列（`'2026-12-03T20:30:00+09:00'`）は、`Z` の形に揃える。1ミリ秒より細かい値は切り捨てる
 * - タイムゾーンの無い日時の文字列は、`timeZone` を指定しないと `RangeError`。指定すると、その場所の壁時計の日時として読む
 *   （夏時間で時計が飛ぶ・重なる時刻は `DateTime.toDate` と同じ）
 * - 日付だけ・年月の文字列は `RangeError`
 * @param value 瞬間にする値
 * @param options タイムゾーンの無い文字列を、どの場所の壁時計の日時として読むか
 * @returns 瞬間
 * @throws {RangeError} 瞬間にできない場合や、0001〜9999 年を外れる場合
 */
export default function from(
  value: Date | number | string | Fields,
  options: TimeZoneOptions = {},
): Instant {
  if (typeof value === 'string') {
    return _fromString(value, options);
  }
  if (typeof value === 'number') {
    return _fromEpochMilliseconds(value, value);
  }
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw createInvalidValueError(INSTANT, value, 'a valid Date');
    }
    return fromEpochMillisecondsChecked(value.getTime());
  }
  if (typeof value === 'object' && value !== null) {
    return _fromEpochMilliseconds(value.epochMilliseconds, value);
  }
  throw createInvalidValueError(INSTANT, value, EXPECTED);
}
