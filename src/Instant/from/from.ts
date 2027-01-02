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
 * 日時の文字列をタイムスタンプにする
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
 * 値を検証し、タイムスタンプに変換する
 *
 * - `Date`・エポックからのミリ秒（整数）・`{ epochMilliseconds }`（Temporal の `Instant`）を受け付ける
 * - `Z` 付き・オフセット付きの日時の文字列（`'2026-12-03T20:30:00+09:00'`）は、`Z` の形式に揃える。1ミリ秒未満は切り捨てる
 * - タイムゾーンのない日時の文字列は、`timeZone` を指定すると、そのタイムゾーンの日時として扱う。指定しなければ `RangeError`（夏時間の切り替えで存在しない時刻・2回ある時刻の扱いは `DateTime.toDate` と同じ）
 * - 日付だけ・年月の文字列は `RangeError`
 * @param value 変換する値
 * @param options タイムゾーンのない文字列を、どのタイムゾーンの日時として扱うか
 * @returns タイムスタンプ
 * @throws {RangeError} タイムスタンプに変換できない場合や、0001〜9999 年に収まらない場合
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
