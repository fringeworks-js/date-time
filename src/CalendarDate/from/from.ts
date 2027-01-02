import {
  CALENDAR_DATE,
  CALENDAR_DATE_EXPECTED,
  fromParts,
} from '../../_internal/_calendarDate';
import { isValidDateParts } from '../../_internal/_civil';
import {
  toDateParts,
  validateDayStartHour,
} from '../../_internal/_dayBoundary';
import { createInvalidValueError } from '../../_internal/_errors';
import { readFields } from '../../_internal/_fields';
import {
  parseDateTime,
  validateParseOptions,
} from '../../_internal/_parseDateTime';
import type { ParseOptions } from '../../types';
import type { CalendarDate } from '../types';
import type { Fields } from './types';

/**
 * 文字列・オブジェクトを検証し、日付に変換する
 *
 * 文字列は、日付（`'2026-12-03'`）と日時（`'2026-12-03T20:30'`・`'2026-12-03 20:30:00'`）を受け付ける。日時は日付の部分を使う（`dayStartHour` で、日付が変わる時刻を指定できる）。
 * - `Z` 付きの日時は、`timeZone` を指定すると、そのタイムゾーンの日付に変換する。指定しなければ `RangeError`
 * - オフセット付きの日時は、`timeZone` か `offset: 'ignore'` を指定しなければ `RangeError`
 * - 年月（`'2026-12'`）、区切りのない形式、拡張した年、暦の注記、表示用の形式（`'2026/12/03'`）は `RangeError`
 *
 * オブジェクトは `{ year, month, day }` を受け付ける。Temporal の `PlainDate`（ISO 暦）もそのまま渡すことができる。
 * @param value 文字列か `{ year, month, day }`
 * @param options 文字列を読み取るときのオプション
 * @returns 日付
 * @throws {RangeError} 日付に変換できない場合
 */
export default function from(
  value: string | Fields,
  options: ParseOptions = {},
): CalendarDate {
  if (typeof value !== 'string') {
    const { year, month, day } = readFields(
      value,
      ['year', 'month', 'day'],
      CALENDAR_DATE,
      '{ year, month, day }',
    );
    if (!isValidDateParts(year, month, day)) {
      throw createInvalidValueError(
        CALENDAR_DATE,
        value,
        'an existing date (years 0001-9999)',
      );
    }
    return fromParts({ year, month, day });
  }
  validateParseOptions(options);
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const target = { kind: CALENDAR_DATE, expected: CALENDAR_DATE_EXPECTED };
  const { precision, wallClock } = parseDateTime(value, target, options);
  if (precision === 'month') {
    throw createInvalidValueError(CALENDAR_DATE, value, CALENDAR_DATE_EXPECTED);
  }
  return fromParts(
    precision === 'second'
      ? toDateParts(wallClock, dayStartHour, CALENDAR_DATE)
      : wallClock,
  );
}
