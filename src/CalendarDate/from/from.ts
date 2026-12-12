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
 * 文字列・オブジェクトを確かめて、日付にする
 *
 * 文字列は、日付（`'2026-12-03'`）と日時（`'2026-12-03T20:30'`・`'2026-12-03 20:30:00'`）を受け付け、
 * 日時は日付の部分を取る（`dayStartHour` を指定すれば1日の区切りを考える）。
 * - `Z` 付きの日時は、`timeZone` を指定しないと `RangeError`。指定すると、その場所の日付にする
 * - オフセット付きの日時は、`timeZone` か `offset: 'ignore'` を指定しないと `RangeError`
 * - 年月（`'2026-12'`）、区切りの無い形、拡張した年、暦の注記、表示用の形（`'2026/12/03'`）は `RangeError`
 *
 * オブジェクトは `{ year, month, day }` を受け付ける。Temporal の `PlainDate`（ISO の暦）もそのまま渡せる
 * @param value 文字列か `{ year, month, day }`
 * @param options 文字列を読むときのオプション
 * @returns 日付
 * @throws {RangeError} 日付にできない場合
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
