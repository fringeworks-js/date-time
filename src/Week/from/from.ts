import { isValidDateParts, toDayNumber } from '../../_internal/_civil';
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
import {
  WEEK,
  WEEK_EXPECTED,
  fromWeekParts,
  getWeekOfChecked,
  isValidWeekParts,
  isWeek,
} from '../../_internal/_week';
import type { ParseOptions } from '../../types';
import type { Week } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（日付・日時も受け付けることを含める）
 */
const EXPECTED = `${WEEK_EXPECTED}, a date or a date-time`;

/**
 * 文字列・オブジェクトを検証し、週に変換する
 *
 * 文字列は週（`'2026-W49'`）・日付・日時を受け付け、日付・日時は属する週に変換する。日時の扱い（`Z` 付き・オフセット付き・`dayStartHour`）は `CalendarDate.from` と同じ。年月は `RangeError`。
 * オブジェクトは `{ weekYear, week }` と、日付（`{ year, month, day }`・Temporal の `PlainDate`）を受け付ける。
 * @param value 文字列かオブジェクト
 * @param options 文字列を読み取るときのオプション
 * @returns 週
 * @throws {RangeError} 週に変換できない場合
 */
export default function from(
  value: string | Fields,
  options: ParseOptions = {},
): Week {
  if (typeof value !== 'string') {
    if (typeof value === 'object' && value !== null && 'weekYear' in value) {
      const { weekYear, week } = readFields(
        value,
        ['weekYear', 'week'],
        WEEK,
        '{ weekYear, week }',
      );
      if (!isValidWeekParts(weekYear, week)) {
        throw createInvalidValueError(WEEK, value, 'an existing ISO week');
      }
      return fromWeekParts({ weekYear, week });
    }
    const { year, month, day } = readFields(
      value,
      ['year', 'month', 'day'],
      WEEK,
      '{ weekYear, week } or { year, month, day }',
    );
    if (!isValidDateParts(year, month, day)) {
      throw createInvalidValueError(
        WEEK,
        value,
        'an existing date (years 0001-9999)',
      );
    }
    return getWeekOfChecked(toDayNumber(year, month, day));
  }
  if (isWeek(value)) {
    return value;
  }
  validateParseOptions(options);
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const { precision, wallClock } = parseDateTime(
    value,
    { kind: WEEK, expected: EXPECTED },
    options,
  );
  if (precision === 'month') {
    throw createInvalidValueError(WEEK, value, EXPECTED);
  }
  const { year, month, day } =
    precision === 'second'
      ? toDateParts(wallClock, dayStartHour, WEEK)
      : wallClock;
  return getWeekOfChecked(toDayNumber(year, month, day));
}
