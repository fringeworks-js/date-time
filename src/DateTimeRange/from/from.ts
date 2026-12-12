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
 * オブジェクト・文字列を確かめて、日時の範囲にする
 *
 * - オブジェクトは `{ start, end }`。端は `DateTime.from` が受け付けるもの（`Z` 付きは `timeZone` を渡す）で、
 *   `null`・`undefined`・省略は開いた端になる
 * - 文字列は ISO 8601 の範囲（`'2026-12-03T20:00:00/2026-12-04T06:00:00'`）。開いた端は `..`
 * - 始まりが終わりより後なら `RangeError`（同じなら長さ0の範囲）
 * @param value オブジェクトか文字列
 * @param options 端の文字列を読むときのオプション（`DateTime.from` と同じ）
 * @returns 日時の範囲
 * @throws {RangeError} 日時の範囲にできない場合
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
