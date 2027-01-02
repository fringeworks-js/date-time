import {
  fromDayNumberChecked,
  toDayNumberOf,
} from '../../_internal/_calendarDate';
import {
  assertRangeOrder,
  DATE_RANGE,
  readRangeInput,
} from '../../_internal/_range';
import calendarDateFrom from '../../CalendarDate/from/from';
import type { Fields as CalendarDateFields } from '../../CalendarDate/from/types';
import type { ExcludeEndOptions, ParseOptions } from '../../types';
import type { DateRange } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  '{ start, end } or an ISO 8601 interval such as "2026-12-01/2026-12-07" (".." for an open end)';

/**
 * オブジェクト・文字列を検証し、日付の範囲に変換する
 *
 * - オブジェクトは `{ start, end }`。`start`・`end` には、`CalendarDate.from` が受け付ける値（日時の文字列、Temporal の `PlainDate` など）を渡すことができる。`null`・`undefined`・省略は、開始または終了がないものとして扱う
 * - 文字列は ISO 8601 の範囲（`'2026-12-01/2026-12-07'`）。開始または終了がない側は `..` にする（`'2026-12-01/..'`）
 * - 開始が終了より後なら `RangeError`（入れ替えない）
 * - `excludeEnd: true` を指定すると、終了日を除き、前日までの範囲にする（12/1〜12/3 の宿泊は `12-01`〜`12-02` の2泊）。開始日と終了日が同じなら、日付が残らないので `RangeError`
 * @param value オブジェクトか文字列
 * @param options 文字列を読み取るときのオプション（`CalendarDate.from` と同じ）と、終了日を除くかどうか
 * @returns 日付の範囲
 * @throws {RangeError} 日付の範囲に変換できない場合
 */
export default function from(
  value: Fields | string,
  options: ParseOptions & ExcludeEndOptions = {},
): DateRange {
  const input = readRangeInput(value, DATE_RANGE, EXPECTED, true);
  const read = (side: unknown) =>
    side === null
      ? null
      : calendarDateFrom(side as string | CalendarDateFields, options);
  const range = { start: read(input.start), end: read(input.end) };
  assertRangeOrder(range, DATE_RANGE, value, options.excludeEnd);
  if (options.excludeEnd && range.end !== null) {
    range.end = fromDayNumberChecked(toDayNumberOf(range.end) - 1);
  }
  return range;
}
