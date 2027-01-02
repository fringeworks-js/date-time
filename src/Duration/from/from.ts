import {
  DURATION,
  readIntegerField,
  readIsoDuration,
  toSafeNumber,
} from '../../_internal/_duration';
import { createInvalidValueError } from '../../_internal/_errors';
import type { Duration } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  'an integer of milliseconds, an ISO 8601 duration such as "PT1H30M" or "P3D", or { weeks?, days?, hours?, minutes?, seconds?, milliseconds? }';

/**
 * 年・月を渡したときの説明（エラーのメッセージに使う）
 */
const NO_YEAR_MONTH =
  'a duration without years or months, because their length varies (pass { years, months } to add of CalendarDate, DateTime or YearMonth instead)';

/**
 * 単位ごとのミリ秒の数
 */
const WEEK = 604_800_000n;
const DAY = 86_400_000n;
const HOUR = 3_600_000n;
const MINUTE = 60_000n;
const SECOND = 1000n;

/**
 * 1ミリ秒のナノ秒の数
 */
const MILLISECOND_NANOSECONDS = 1_000_000n;

/**
 * 数値・文字列・オブジェクトを検証し、時間の長さ（ミリ秒の整数）に変換する
 *
 * - 数値は、安全な整数だけを受け付け、ミリ秒としてそのまま返す
 * - 文字列は、ISO 8601 の時間の長さ（`'PT1H30M'`・`'P3D'`・`'P1W'`・`'-PT1H'`）を受け付ける。1日は24時間として扱う。小数は秒だけに使用することができる（`'PT9.58S'` は `9580`）。`'PT1.5H'` は `RangeError`
 * - オブジェクトは、`{ weeks?, days?, hours?, minutes?, seconds?, milliseconds? }` と Temporal の `Duration` を受け付ける。単位ごとに符号が異なってもよい
 * - 1ミリ秒未満は 0 の方向へ切り捨てる
 * - 年・月（`'P1M'`・`{ months: 1 }`）は日数が一定でないため、0 でなければ `RangeError`（「3か月後」を求めるときは、`CalendarDate.add(date, { months: 3 })` のように `add` に直接渡す）
 * @param value 数値・文字列・オブジェクト
 * @returns 時間の長さ（ミリ秒）
 * @throws {RangeError} 時間の長さに変換できない場合
 */
export default function from(value: number | string | Fields): Duration {
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value)) {
      throw createInvalidValueError(DURATION, value, EXPECTED);
    }
    return value;
  }
  if (typeof value === 'string') {
    const fields = readIsoDuration(value);
    if (!fields) {
      throw createInvalidValueError(DURATION, value, EXPECTED);
    }
    if (fields.years !== 0n || fields.months !== 0n) {
      throw createInvalidValueError(DURATION, value, NO_YEAR_MONTH);
    }
    const milliseconds =
      fields.weeks * WEEK +
      fields.days * DAY +
      fields.hours * HOUR +
      fields.minutes * MINUTE +
      fields.seconds * SECOND +
      fields.milliseconds;
    return toSafeNumber(
      BigInt(fields.sign) * milliseconds,
      DURATION,
      value,
      'a duration',
    );
  }
  if (typeof value !== 'object' || value === null) {
    throw createInvalidValueError(DURATION, value, EXPECTED);
  }
  const record = value as Record<string, unknown>;
  const read = (key: string) =>
    readIntegerField(record, key, DURATION, value, EXPECTED);
  if (read('years') !== 0n || read('months') !== 0n) {
    throw createInvalidValueError(DURATION, value, NO_YEAR_MONTH);
  }
  const nanoseconds =
    (read('weeks') * WEEK +
      read('days') * DAY +
      read('hours') * HOUR +
      read('minutes') * MINUTE +
      read('seconds') * SECOND +
      read('milliseconds')) *
      MILLISECOND_NANOSECONDS +
    read('microseconds') * 1000n +
    read('nanoseconds');
  // bigint の割り算は 0 の方へ切り捨てる
  return toSafeNumber(
    nanoseconds / MILLISECOND_NANOSECONDS,
    DURATION,
    value,
    'a duration',
  );
}
