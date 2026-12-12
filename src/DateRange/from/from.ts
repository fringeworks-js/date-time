import {
  assertRangeOrder,
  DATE_RANGE,
  readRangeInput,
} from '../../_internal/_range';
import calendarDateFrom from '../../CalendarDate/from/from';
import type { Fields as CalendarDateFields } from '../../CalendarDate/from/types';
import type { ParseOptions } from '../../types';
import type { DateRange } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  '{ start, end } or an ISO 8601 interval such as "2026-12-01/2026-12-07" (".." for an open end)';

/**
 * オブジェクト・文字列を確かめて、日付の範囲にする
 *
 * - オブジェクトは `{ start, end }`。端は `CalendarDate.from` が受け付けるもの（日時の文字列・Temporal の `PlainDate` など）で、
 *   `null`・`undefined`・省略は開いた端になる
 * - 文字列は ISO 8601 の範囲（`'2026-12-01/2026-12-07'`）。開いた端は `..`（`'2026-12-01/..'`）
 * - 始まりが終わりより後なら `RangeError`（黙って入れ替えない）
 * @param value オブジェクトか文字列
 * @param options 端の文字列を読むときのオプション（`CalendarDate.from` と同じ）
 * @returns 日付の範囲
 * @throws {RangeError} 日付の範囲にできない場合
 */
export default function from(
  value: Fields | string,
  options: ParseOptions = {},
): DateRange {
  const input = readRangeInput(value, DATE_RANGE, EXPECTED, true);
  const read = (side: unknown) =>
    side === null
      ? null
      : calendarDateFrom(side as string | CalendarDateFields, options);
  const range = { start: read(input.start), end: read(input.end) };
  assertRangeOrder(range, DATE_RANGE, value);
  return range;
}
