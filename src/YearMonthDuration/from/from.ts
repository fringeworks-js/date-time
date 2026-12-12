import {
  readIntegerField,
  readIsoDuration,
  toSafeNumber,
  YEAR_MONTH_DURATION,
} from '../../_internal/_duration';
import { createInvalidValueError } from '../../_internal/_errors';
import type { YearMonthDuration } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  'an integer of months, an ISO 8601 duration such as "P1Y3M", or { years?, months? }';

/**
 * 週〜秒を渡したときの説明（エラーのメッセージに使う）
 */
const NO_DAY_TIME =
  'a duration of years and months only (use Duration for weeks, days and times)';

/**
 * 週〜ナノ秒の単位
 */
const DAY_TIME_KEYS = [
  'weeks',
  'days',
  'hours',
  'minutes',
  'seconds',
  'milliseconds',
  'microseconds',
  'nanoseconds',
] as const;

/**
 * 数・文字列・オブジェクトを確かめて、年月の長さ（月の整数）にする
 *
 * - 数は、安全な整数を月の数としてそのまま返す
 * - 文字列は ISO 8601 の長さ（`'P1Y3M'`・`'P15M'`・`'-P1Y'`）を受け付ける
 * - オブジェクトは `{ years?, months? }` と Temporal の `Duration` を受け付ける（`{ years: 1, months: 3 }` は `15`）
 * - 週〜秒は、0 でなければ `RangeError`（`Duration` で扱う）。小数は `RangeError`
 * @param value 数・文字列・オブジェクト
 * @returns 年月の長さ（月）
 * @throws {RangeError} 年月の長さにできない場合
 */
export default function from(
  value: number | string | Fields,
): YearMonthDuration {
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value)) {
      throw createInvalidValueError(YEAR_MONTH_DURATION, value, EXPECTED);
    }
    return value;
  }
  if (typeof value === 'string') {
    const fields = readIsoDuration(value);
    if (!fields || fields.hasFraction) {
      throw createInvalidValueError(YEAR_MONTH_DURATION, value, EXPECTED);
    }
    if (
      fields.weeks !== 0n ||
      fields.days !== 0n ||
      fields.hours !== 0n ||
      fields.minutes !== 0n ||
      fields.seconds !== 0n
    ) {
      throw createInvalidValueError(YEAR_MONTH_DURATION, value, NO_DAY_TIME);
    }
    return toSafeNumber(
      BigInt(fields.sign) * (fields.years * 12n + fields.months),
      YEAR_MONTH_DURATION,
      value,
      'a duration',
    );
  }
  if (typeof value !== 'object' || value === null) {
    throw createInvalidValueError(YEAR_MONTH_DURATION, value, EXPECTED);
  }
  const record = value as Record<string, unknown>;
  const read = (key: string) =>
    readIntegerField(record, key, YEAR_MONTH_DURATION, value, EXPECTED);
  if (DAY_TIME_KEYS.some((key) => read(key) !== 0n)) {
    throw createInvalidValueError(YEAR_MONTH_DURATION, value, NO_DAY_TIME);
  }
  return toSafeNumber(
    read('years') * 12n + read('months'),
    YEAR_MONTH_DURATION,
    value,
    'a duration',
  );
}
