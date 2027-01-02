import {
  assertRangeOrder,
  readRangeInput,
  YEAR_MONTH_RANGE,
} from '../../_internal/_range';
import {
  fromMonthNumberChecked,
  fromYearMonthParts,
  toMonthNumber,
  toYearMonthParts,
} from '../../_internal/_yearMonth';
import type {
  ClosingDayOptions,
  ExcludeEndOptions,
  ParseOptions,
} from '../../types';
import yearMonthFrom from '../../YearMonth/from/from';
import type { Fields as YearMonthFields } from '../../YearMonth/from/types';
import type { YearMonthRange } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  '{ start, end } or an ISO 8601 interval such as "2026-04/2027-03" (".." for an open end)';

/**
 * オブジェクト・文字列を検証し、年月の範囲に変換する
 *
 * - オブジェクトは `{ start, end }`。`start`・`end` には、`YearMonth.from` が受け付ける値を渡すことができる（日付・日時の文字列も可。`closingDay` も使用することができる）。`null`・`undefined`・省略は、開始または終了がないものとして扱う
 * - 文字列は ISO 8601 の範囲（`'2026-04/2027-03'`）。開始または終了がない側は `..` にする
 * - 開始が終了より後なら `RangeError`
 * - `excludeEnd: true` を指定すると、終了の月を除き、前の月までの範囲にする（`2026-04` と、12か月後の `2027-04` から12か月の範囲を作るときなど）。日付を渡したときは、年月に変換してから除く。開始と終了が同じ月なら、月が残らないので `RangeError`
 * @param value オブジェクトか文字列
 * @param options 値を読み取るときのオプション（`YearMonth.from` と同じ）と、終了の月を除くかどうか
 * @returns 年月の範囲
 * @throws {RangeError} 年月の範囲に変換できない場合
 */
export default function from(
  value: Fields | string,
  options: ParseOptions & ClosingDayOptions & ExcludeEndOptions = {},
): YearMonthRange {
  const input = readRangeInput(value, YEAR_MONTH_RANGE, EXPECTED, true);
  const read = (side: unknown) =>
    side === null
      ? null
      : yearMonthFrom(side as string | YearMonthFields, options);
  const range = { start: read(input.start), end: read(input.end) };
  assertRangeOrder(range, YEAR_MONTH_RANGE, value, options.excludeEnd);
  if (options.excludeEnd && range.end !== null) {
    range.end = fromYearMonthParts(
      fromMonthNumberChecked(
        toMonthNumber(toYearMonthParts(range.end)) - 1,
        YEAR_MONTH_RANGE,
      ),
    );
  }
  return range;
}
