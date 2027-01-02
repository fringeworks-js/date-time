import { isValidTimeParts } from '../../_internal/_dateTime';
import { createInvalidValueError } from '../../_internal/_errors';
import { isValidExtendedTimeParts } from '../../_internal/_extendedTime';
import {
  parseDateTime,
  validateParseOptions,
} from '../../_internal/_parseDateTime';
import type { TimeParts } from '../../_internal/_time';
import {
  formatTime,
  readTimeFields,
  readTimeString,
  TIME,
} from '../../_internal/_time';
import type { Time } from '../types';
import type { Fields, FromOptions } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED = '"HH:mm", "HH:mm:ss" or a date-time (00:00:00-23:59:59)';

/**
 * 時・分・秒を検証し、時刻に変換する
 * 24時〜47時台は、`ExtendedTime` を案内する
 */
function _toTime(parts: TimeParts, value: unknown): Time {
  if (isValidTimeParts(parts.hour, parts.minute, parts.second)) {
    return formatTime(parts) as Time;
  }
  if (isValidExtendedTimeParts(parts)) {
    throw createInvalidValueError(
      TIME,
      value,
      `a time from 00:00:00 to 23:59:59. Use ExtendedTime.from for times past 24:00, and ExtendedTime.toTime to wrap them into a Time`,
    );
  }
  throw createInvalidValueError(TIME, value, EXPECTED);
}

/**
 * 文字列・オブジェクトを検証し、時刻に変換する
 *
 * 文字列は、時刻（`'20:30:00'`）、秒のない形式（`'20:30'`。HTML の `time` の入力欄）、日時を受け付け、1秒未満は切り捨てる。日時は時刻の部分を使い、`Z` 付き・オフセット付きの扱いは `DateTime.from` と同じ。
 * - 日付だけ・年月の文字列は `RangeError`
 * - オフセット付きの時刻だけの文字列（`'20:30Z'`）は、日付がないとタイムゾーンを変換できないので `RangeError`
 * - `'24:00'` と24時を超える時刻（`'25:00'`）は `RangeError`（`ExtendedTime` で扱う）
 *
 * オブジェクトは `{ hour, minute?, second? }` を受け付ける。Temporal の `PlainTime` もそのまま渡すことができる。
 * @param value 文字列かオブジェクト
 * @param options 文字列を読み取るときのオプション
 * @returns 時刻
 * @throws {RangeError} 時刻に変換できない場合
 */
export default function from(
  value: string | Fields,
  options: FromOptions = {},
): Time {
  if (typeof value !== 'string') {
    return _toTime(readTimeFields(value, TIME), value);
  }
  const parts = readTimeString(value);
  if (parts) {
    return _toTime(parts, value);
  }
  validateParseOptions(options);
  const { precision, wallClock } = parseDateTime(
    value,
    { kind: TIME, expected: EXPECTED },
    options,
  );
  if (precision !== 'second') {
    throw createInvalidValueError(TIME, value, EXPECTED);
  }
  return formatTime(wallClock) as Time;
}
