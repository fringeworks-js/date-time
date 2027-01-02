import { createInvalidValueError } from '../../_internal/_errors';
import { parseMonthOf } from '../../_internal/_fiscalMonth';
import { assertMonth, MONTH } from '../../_internal/_month';
import type { ClosingDayOptions, ParseOptions } from '../../types';
import type { Month } from '../types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED =
  'an integer from 1 to 12, "YYYY-MM", a date or a date-time (years 0001-9999)';

/**
 * 数値・文字列を検証し、月に変換する
 *
 * 数値は 1〜12 の整数を受け付ける。`0` は `RangeError`（`Date#getMonth()` の値は1つずれるので、`Date` からは `Month.fromDate` で取得する）。
 * 文字列は年月・日付・日時を受け付け、月の部分を使う。日付・日時には `closingDay` も使用することができる。日時の扱い（`Z` 付き・オフセット付き・`dayStartHour`）は `YearMonth.from` と同じ。
 * 数字だけの文字列（`'12'`）は `RangeError`。
 * @param value 数値か文字列
 * @param options 文字列を読み取るときのオプションと締め日
 * @returns 月
 * @throws {RangeError} 月に変換できない場合
 */
export default function from(
  value: number | string,
  options: ParseOptions & ClosingDayOptions = {},
): Month {
  if (typeof value === 'number') {
    assertMonth(value);
    return value;
  }
  if (typeof value !== 'string') {
    throw createInvalidValueError(MONTH, value, EXPECTED);
  }
  return parseMonthOf(value, { kind: MONTH, expected: EXPECTED }, options)
    .month as Month;
}
