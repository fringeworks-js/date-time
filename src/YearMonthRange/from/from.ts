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
 * オブジェクト・文字列を確かめて、年月の範囲にする
 *
 * - オブジェクトは `{ start, end }`。端は `YearMonth.from` が受け付けるもの（日付・日時の文字列も。`closingDay` を渡せる）で、
 *   `null`・`undefined`・省略は開いた端になる
 * - 文字列は ISO 8601 の範囲（`'2026-04/2027-03'`）。開いた端は `..`
 * - 始まりが終わりより後なら `RangeError`
 * - `excludeEnd: true` を渡すと、終わりの月を除いて前の月までの範囲にする（`2026-04` と、その12か月後の `2027-04` から12か月の範囲を作るときなど）。
 *   端に日付を渡したときは、年月にしてから除く。始まりと終わりが同じ月なら、1か月も残らないので `RangeError`
 * @param value オブジェクトか文字列
 * @param options 端を読むときのオプション（`YearMonth.from` と同じ）と、終わりを除くか
 * @returns 年月の範囲
 * @throws {RangeError} 年月の範囲にできない場合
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
