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
  'an integer of seconds, an ISO 8601 duration such as "PT1H30M" or "P3D", or { weeks?, days?, hours?, minutes?, seconds? }';

/**
 * 年・月を渡したときの説明（エラーのメッセージに使う）
 */
const NO_YEAR_MONTH =
  'a duration without years or months (use YearMonthDuration for them)';

/**
 * 単位ごとの秒の数
 */
const WEEK = 604_800n;
const DAY = 86_400n;
const HOUR = 3600n;
const MINUTE = 60n;
const BILLION = 1_000_000_000n;

/**
 * 数・文字列・オブジェクトを確かめて、長さ（秒の整数）にする
 *
 * - 数は、安全な整数を秒としてそのまま返す
 * - 文字列は ISO 8601 の長さ（`'PT1H30M'`・`'P3D'`・`'P1W'`・`'-PT1H'`）を受け付ける。1日は24時間として読む。
 *   小数は秒だけに認め、0 の方へ切り捨てる（`'PT1.5S'` は 1）。`'PT1.5H'` は `RangeError`
 * - オブジェクトは `{ weeks?, days?, hours?, minutes?, seconds? }` と Temporal の `Duration` を受け付ける。
 *   単位の符号が混ざっていてもよい。1秒より細かい値は 0 の方へ切り捨てる
 * - 年・月（`'P1M'`・`{ months: 1 }`）は、0 でなければ `RangeError`（`YearMonthDuration` で扱う）
 * @param value 数・文字列・オブジェクト
 * @returns 長さ（秒）
 * @throws {RangeError} 長さにできない場合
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
    const seconds =
      fields.weeks * WEEK +
      fields.days * DAY +
      fields.hours * HOUR +
      fields.minutes * MINUTE +
      fields.seconds;
    return toSafeNumber(
      BigInt(fields.sign) * seconds,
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
      read('seconds')) *
      BILLION +
    read('milliseconds') * 1_000_000n +
    read('microseconds') * 1000n +
    read('nanoseconds');
  // bigint の割り算は 0 の方へ切り捨てる
  const seconds = nanoseconds / BILLION;
  return toSafeNumber(seconds, DURATION, value, 'a duration');
}
