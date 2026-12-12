import {
  getYearMonthOf,
  validateClosingDay,
} from '../../_internal/_closingDay';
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
  fromYearMonthParts,
  isValidYearMonthParts,
  YEAR_MONTH,
  YEAR_MONTH_EXPECTED,
} from '../../_internal/_yearMonth';
import type { ClosingDayOptions, ParseOptions } from '../../types';
import type { YearMonth } from '../types';
import type { Fields } from './types';

/**
 * 文字列・オブジェクトを確かめて、年月にする
 *
 * 文字列は、年月（`'2026-12'`）・日付（`'2026-12-03'`）・日時（`'2026-12-03T20:30'`）を受け付ける。
 * 日付・日時はどの月かを返し、`closingDay` を指定すれば何月分か（締め日）、
 * `dayStartHour` を指定すれば1日の区切りを考える。
 * `Z` 付き・オフセット付きの日時の扱いは `CalendarDate.from` と同じ
 *
 * オブジェクトは `{ year, month }` を受け付ける。Temporal の `PlainYearMonth`（ISO の暦）もそのまま渡せる
 * @param value 文字列か `{ year, month }`
 * @param options 文字列を読むときのオプションと締め日
 * @returns 年月
 * @throws {RangeError} 年月にできない場合
 */
export default function from(
  value: string | Fields,
  options: ParseOptions & ClosingDayOptions = {},
): YearMonth {
  if (typeof value !== 'string') {
    const { year, month } = readFields(
      value,
      ['year', 'month'],
      YEAR_MONTH,
      '{ year, month }',
    );
    if (!isValidYearMonthParts(year, month)) {
      throw createInvalidValueError(
        YEAR_MONTH,
        value,
        'a valid year and month (years 0001-9999)',
      );
    }
    return fromYearMonthParts({ year, month });
  }
  validateParseOptions(options);
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const closingDay = validateClosingDay(options);
  const target = { kind: YEAR_MONTH, expected: YEAR_MONTH_EXPECTED };
  const { precision, wallClock } = parseDateTime(value, target, options);
  if (precision === 'month') {
    return fromYearMonthParts(wallClock);
  }
  const date =
    precision === 'second'
      ? toDateParts(wallClock, dayStartHour, YEAR_MONTH)
      : wallClock;
  return fromYearMonthParts(getYearMonthOf(date, closingDay));
}
