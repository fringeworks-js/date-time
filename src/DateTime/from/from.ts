import { isValidDateParts } from '../../_internal/_civil';
import {
  DATE_TIME,
  DATE_TIME_EXPECTED,
  fromWallClockParts,
  isValidTimeParts,
} from '../../_internal/_dateTime';
import { createInvalidValueError } from '../../_internal/_errors';
import { readFields } from '../../_internal/_fields';
import {
  parseDateTime,
  validateParseOptions,
} from '../../_internal/_parseDateTime';
import type { DateTime } from '../types';
import type { Fields, FromOptions } from './types';

/**
 * 期待する形の説明（受け付ける文字列の形を含める）
 */
const EXPECTED =
  '"YYYY-MM-DDTHH:mm", "YYYY-MM-DDTHH:mm:ss" or "YYYY-MM-DD HH:mm:ss" (an existing date-time, years 0001-9999)';

/**
 * 時・分・秒のプロパティを読む（省略したものは 0）
 */
function _readTimeField(value: Fields, key: 'hour' | 'minute' | 'second') {
  const field: unknown = value[key];
  if (field === undefined) {
    return 0;
  }
  if (typeof field !== 'number') {
    throw createInvalidValueError(
      DATE_TIME,
      value,
      '{ year, month, day, hour?, minute?, second? }',
    );
  }
  return field;
}

/**
 * 文字列・オブジェクトを検証し、日時に変換する
 *
 * 文字列は、日時（`'2026-12-03T20:30:00'`）、秒のない形式（`'2026-12-03T20:30'`。HTML の `datetime-local`）、空白区切り（`'2026-12-03 20:30:00'`。データベースの `DATETIME`）を受け付け、1秒未満は切り捨てる。
 * - `Z` 付きは、`timeZone` を指定すると、そのタイムゾーンの日時に変換する。指定しなければ `RangeError`
 * - オフセット付きは、`timeZone` か `offset: 'ignore'`（オフセットを無視する）を指定しなければ `RangeError`
 * - タイムゾーンのない文字列は、`timeZone` を指定しても変換しない（すでにそのタイムゾーンの日時とみなす）
 * - 日付だけ（`'2026-12-03'`）・年月は `RangeError`（`CalendarDate.toDateTime` で時刻を指定して日時にする）
 *
 * オブジェクトは `{ year, month, day, hour?, minute?, second? }` を受け付ける。Temporal の `PlainDateTime` もそのまま渡すことができる。
 * @param value 文字列かオブジェクト
 * @param options 文字列を読み取るときのオプション
 * @returns 日時
 * @throws {RangeError} 日時に変換できない場合
 */
export default function from(
  value: string | Fields,
  options: FromOptions = {},
): DateTime {
  if (typeof value !== 'string') {
    const { year, month, day } = readFields(
      value,
      ['year', 'month', 'day'],
      DATE_TIME,
      '{ year, month, day, hour?, minute?, second? }',
    );
    const hour = _readTimeField(value, 'hour');
    const minute = _readTimeField(value, 'minute');
    const second = _readTimeField(value, 'second');
    if (
      !isValidDateParts(year, month, day) ||
      !isValidTimeParts(hour, minute, second)
    ) {
      throw createInvalidValueError(DATE_TIME, value, DATE_TIME_EXPECTED);
    }
    return fromWallClockParts({ year, month, day, hour, minute, second });
  }
  validateParseOptions(options);
  const { precision, wallClock } = parseDateTime(
    value,
    { kind: DATE_TIME, expected: EXPECTED },
    options,
  );
  if (precision !== 'second') {
    throw createInvalidValueError(DATE_TIME, value, EXPECTED);
  }
  return fromWallClockParts(wallClock);
}
