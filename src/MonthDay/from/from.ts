import { createInvalidValueError } from '../../_internal/_errors';
import { readFields } from '../../_internal/_fields';
import type { MonthDayParts } from '../../_internal/_monthDay';
import {
  fromMonthDayParts,
  isValidMonthDayParts,
  MONTH_DAY,
  readMonthDayString,
} from '../../_internal/_monthDay';
import { parseDateParts } from '../../_internal/_parseDate';
import type { ParseOptions } from '../../types';
import type { MonthDay } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  '"MM-DD", "--MM-DD", a date or a date-time (an existing month and day)';

/**
 * オブジェクトの説明（エラーのメッセージに使う）
 */
const FIELDS_EXPECTED = '{ month, day } or { monthCode, day }';

/**
 * 月のコード（`'M12'`）
 */
const MONTH_CODE_PATTERN = /^M(\d{2})$/;

/**
 * オブジェクトから月・日を読む
 */
function _readMonthDayFields(value: Fields): MonthDayParts {
  const { day } = readFields(value, ['day'], MONTH_DAY, FIELDS_EXPECTED);
  const record = value as Record<string, unknown>;
  if (typeof record.month === 'number') {
    return { month: record.month, day };
  }
  const match =
    typeof record.monthCode === 'string'
      ? MONTH_CODE_PATTERN.exec(record.monthCode)
      : null;
  if (!match) {
    throw createInvalidValueError(MONTH_DAY, value, FIELDS_EXPECTED);
  }
  return { month: Number(match[1]), day };
}

/**
 * 文字列・オブジェクトを検証し、月日に変換する
 *
 * 文字列は月日（`'12-03'`・`'--12-03'`）・日付・日時を受け付ける。日付・日時は月日の部分を使い、日時の扱い（`Z` 付き・オフセット付き・`dayStartHour`）は `CalendarDate.from` と同じ。年月の文字列は `RangeError`。
 * オブジェクトは `{ month, day }` を受け付ける。Temporal の `PlainMonthDay`（`monthCode`）・`PlainDate` もそのまま渡すことができる。
 * 実在しない月日（`'02-30'`）は `RangeError`（Temporal のように丸めない）。2月29日は受け付ける。
 * @param value 文字列かオブジェクト
 * @param options 文字列を読み取るときのオプション
 * @returns 月日
 * @throws {RangeError} 月日に変換できない場合
 */
export default function from(
  value: string | Fields,
  options: ParseOptions = {},
): MonthDay {
  if (typeof value !== 'string') {
    const parts = _readMonthDayFields(value);
    if (!isValidMonthDayParts(parts.month, parts.day)) {
      throw createInvalidValueError(
        MONTH_DAY,
        value,
        'an existing month and day',
      );
    }
    return fromMonthDayParts(parts);
  }
  const parts = readMonthDayString(value);
  if (parts) {
    if (!isValidMonthDayParts(parts.month, parts.day)) {
      throw createInvalidValueError(MONTH_DAY, value, EXPECTED);
    }
    return fromMonthDayParts(parts);
  }
  return fromMonthDayParts(
    parseDateParts(value, { kind: MONTH_DAY, expected: EXPECTED }, options),
  );
}
