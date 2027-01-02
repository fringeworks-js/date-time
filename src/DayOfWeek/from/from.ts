import {
  getDayOfWeek,
  isValidDateParts,
  toDayNumber,
} from '../../_internal/_civil';
import { DAY_OF_WEEK, normalizeDayOfWeek } from '../../_internal/_dayOfWeek';
import { createInvalidValueError } from '../../_internal/_errors';
import { readFields } from '../../_internal/_fields';
import { parseDateParts } from '../../_internal/_parseDate';
import type { ParseOptions } from '../../types';
import type { DayOfWeek } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  'an integer from 0 to 7 (0 and 7 are Sunday), a date or a date-time (years 0001-9999)';

/**
 * 数値・文字列・オブジェクトを検証し、曜日に変換する
 *
 * 数値は 1〜7（ISO 8601。1 が月曜）のほか、`Date#getDay()` の日曜の `0` も受け付ける（`DayOfWeek.from(date.getDay())`）。
 * 文字列は日付・日時を受け付け、その日付の曜日にする。日時の扱い（`Z` 付き・オフセット付き・`dayStartHour`）は `CalendarDate.from` と同じ。年月の文字列は `RangeError`。
 * オブジェクトは `{ year, month, day }` を受け付ける。Temporal の `PlainDate` もそのまま渡すことができる。
 * @param value 数値・文字列・オブジェクト
 * @param options 文字列を読み取るときのオプション
 * @returns 曜日
 * @throws {RangeError} 曜日に変換できない場合
 */
export default function from(
  value: number | string | Fields,
  options: ParseOptions = {},
): DayOfWeek {
  if (typeof value === 'number') {
    if (!Number.isInteger(value) || value < 0 || value > 7) {
      throw createInvalidValueError(DAY_OF_WEEK, value, EXPECTED);
    }
    return normalizeDayOfWeek(value, DAY_OF_WEEK);
  }
  let parts;
  if (typeof value === 'string') {
    parts = parseDateParts(
      value,
      { kind: DAY_OF_WEEK, expected: EXPECTED },
      options,
    );
  } else {
    parts = readFields(
      value,
      ['year', 'month', 'day'],
      DAY_OF_WEEK,
      '{ year, month, day }',
    );
    if (!isValidDateParts(parts.year, parts.month, parts.day)) {
      throw createInvalidValueError(
        DAY_OF_WEEK,
        value,
        'an existing date (years 0001-9999)',
      );
    }
  }
  return getDayOfWeek(
    toDayNumber(parts.year, parts.month, parts.day),
  ) as DayOfWeek;
}
