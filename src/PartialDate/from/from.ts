import { fromParts } from '../../_internal/_calendarDate';
import { isValidDateParts } from '../../_internal/_civil';
import {
  toDateParts,
  validateDayStartHour,
} from '../../_internal/_dayBoundary';
import { createInvalidValueError } from '../../_internal/_errors';
import { readFields } from '../../_internal/_fields';
import { isYearNumber } from '../../_internal/_fiscal';
import { pad } from '../../_internal/_format';
import {
  parseDateTime,
  validateParseOptions,
} from '../../_internal/_parseDateTime';
import {
  PARTIAL_DATE,
  PARTIAL_DATE_EXPECTED,
} from '../../_internal/_partialDate';
import type { PartialDateYear } from '../../_internal/_types';
import { readYearString } from '../../_internal/_year';
import {
  fromYearMonthParts,
  isValidYearMonthParts,
} from '../../_internal/_yearMonth';
import type { ParseOptions } from '../../types';
import type { PartialDate } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（受け付ける形を含める）
 */
const EXPECTED =
  '"YYYY", "YYYY-MM", "YYYY-MM-DD", a date-time or a year number (years 0001-9999)';

/**
 * オブジェクトの説明（エラーのメッセージに使う）
 */
const FIELDS_EXPECTED = '{ year, month?, day? }';

/**
 * 年を年の文字列にする（確かめた値を受け取る）
 */
function _fromYear(year: number): PartialDateYear {
  return pad(year, 4) as PartialDateYear;
}

/**
 * オブジェクトを読む
 */
function _fromFields(value: Fields): PartialDate {
  const { year } = readFields(value, ['year'], PARTIAL_DATE, FIELDS_EXPECTED);
  const record = value as Record<string, unknown>;
  const { month, day } = record;
  if (
    (month !== undefined && typeof month !== 'number') ||
    (day !== undefined && typeof day !== 'number') ||
    (month === undefined && day !== undefined)
  ) {
    throw createInvalidValueError(PARTIAL_DATE, value, FIELDS_EXPECTED);
  }
  if (month === undefined) {
    if (!isYearNumber(year)) {
      throw createInvalidValueError(PARTIAL_DATE, value, EXPECTED);
    }
    return _fromYear(year);
  }
  if (day === undefined) {
    if (!isValidYearMonthParts(year, month)) {
      throw createInvalidValueError(PARTIAL_DATE, value, EXPECTED);
    }
    return fromYearMonthParts({ year, month });
  }
  if (!isValidDateParts(year, month, day)) {
    throw createInvalidValueError(PARTIAL_DATE, value, EXPECTED);
  }
  return fromParts({ year, month, day });
}

/**
 * 数値・文字列・オブジェクトを検証し、年や年月までしか分からない日付に変換する
 *
 * - 数値は年（1〜9999 の整数）として受け付ける（`2026` は `'2026'`）
 * - 文字列は `'YYYY'`・`'YYYY-MM'`・`'YYYY-MM-DD'` と日時を受け付ける。日時は日付に変換し、扱い（`Z` 付き・オフセット付き・`dayStartHour`）は `CalendarDate.from` と同じ
 * - オブジェクトは `{ year, month?, day? }` を受け付ける（月を省略して日だけを指定すると `RangeError`）。Temporal の `PlainDate`・`PlainYearMonth` もそのまま渡すことができる
 * @param value 数値・文字列・オブジェクト
 * @param options 文字列を読み取るときのオプション
 * @returns 年や年月までしか分からない日付
 * @throws {RangeError} 年や年月までしか分からない日付に変換できない場合
 */
export default function from(
  value: number | string | Fields,
  options: ParseOptions = {},
): PartialDate {
  if (typeof value === 'number') {
    if (!isYearNumber(value)) {
      throw createInvalidValueError(PARTIAL_DATE, value, EXPECTED);
    }
    return _fromYear(value);
  }
  if (typeof value !== 'string') {
    return _fromFields(value);
  }
  const year = readYearString(value);
  if (year !== undefined) {
    if (!isYearNumber(year)) {
      throw createInvalidValueError(PARTIAL_DATE, value, PARTIAL_DATE_EXPECTED);
    }
    return _fromYear(year);
  }
  validateParseOptions(options);
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const { precision, wallClock } = parseDateTime(
    value,
    { kind: PARTIAL_DATE, expected: EXPECTED },
    options,
  );
  if (precision === 'month') {
    return fromYearMonthParts(wallClock);
  }
  return fromParts(
    precision === 'second'
      ? toDateParts(wallClock, dayStartHour, PARTIAL_DATE)
      : wallClock,
  );
}
