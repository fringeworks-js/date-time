import {
  toDateParts,
  validateDayStartHour,
} from '../../_internal/_dayBoundary';
import { isYearNumber } from '../../_internal/_fiscal';
import {
  parseDateTime,
  validateParseOptions,
} from '../../_internal/_parseDateTime';
import {
  createNotYearError,
  readYearString,
  YEAR,
} from '../../_internal/_year';
import type { ParseOptions } from '../../types';
import type { Year } from '../types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED = '"YYYY", "YYYY-MM", a date or a date-time (years 0001-9999)';

/**
 * 数値・文字列を検証し、年に変換する
 *
 * 数値は 1〜9999 の整数を受け付ける。文字列は4桁の年（`'2026'`）・年月・日付・日時を受け付け、年の部分を使う。
 * 日時の扱い（`Z` 付き・オフセット付き・`dayStartHour`）は `CalendarDate.from` と同じ。
 * 2桁の年（`'26'`）、拡張した年（`'+002026'`）は `RangeError`。
 * @param value 数値か文字列
 * @param options 文字列を読み取るときのオプション
 * @returns 年
 * @throws {RangeError} 年に変換できない場合
 */
export default function from(
  value: number | string,
  options: ParseOptions = {},
): Year {
  if (typeof value === 'number') {
    if (!isYearNumber(value)) {
      throw createNotYearError(YEAR, value);
    }
    return value;
  }
  if (typeof value !== 'string') {
    throw createNotYearError(YEAR, value);
  }
  const year = readYearString(value);
  if (year !== undefined) {
    if (!isYearNumber(year)) {
      throw createNotYearError(YEAR, value);
    }
    return year;
  }
  validateParseOptions(options);
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const { precision, wallClock } = parseDateTime(
    value,
    { kind: YEAR, expected: EXPECTED },
    options,
  );
  return precision === 'second'
    ? toDateParts(wallClock, dayStartHour, YEAR).year
    : wallClock.year;
}
