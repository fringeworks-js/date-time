import {
  assertRangeOrder,
  DATE_TIME_RANGE,
  readRangeInput,
} from '../../_internal/_range';
import dateTimeFrom from '../../DateTime/from/from';
import type {
  Fields as DateTimeFields,
  FromOptions,
} from '../../DateTime/from/types';
import type { DateTimeRange } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  '{ start, end } or an ISO 8601 interval such as "2026-12-03T20:00:00/2026-12-04T06:00:00" (".." for an open end)';

/**
 * オブジェクト・文字列を検証し、日時の範囲に変換する
 *
 * - オブジェクトは `{ start, end }`。`start`・`end` には、`DateTime.from` が受け付ける値を渡すことができる（`Z` 付きは `timeZone` を指定する）。`null`・`undefined`・省略は、開始または終了がないものとして扱う
 * - 文字列は ISO 8601 の範囲（`'2026-12-03T20:00:00/2026-12-04T06:00:00'`）。開始または終了がない側は `..` にする
 * - 開始が終了より後なら `RangeError`（同じなら長さ0の範囲）
 * @param value オブジェクトか文字列
 * @param options 文字列を読み取るときのオプション（`DateTime.from` と同じ）
 * @returns 日時の範囲
 * @throws {RangeError} 日時の範囲に変換できない場合
 */
export default function from(
  value: Fields | string,
  options: FromOptions = {},
): DateTimeRange {
  const input = readRangeInput(value, DATE_TIME_RANGE, EXPECTED, true);
  const read = (side: unknown) =>
    side === null
      ? null
      : dateTimeFrom(side as string | DateTimeFields, options);
  const range = { start: read(input.start), end: read(input.end) };
  assertRangeOrder(range, DATE_TIME_RANGE, value);
  return range;
}
