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
 * 数・文字列を確かめて、月にする
 *
 * 数は 1〜12 の整数を受け付ける。`Date#getMonth()` の 0〜11 とは1つずれるので、`0` は `RangeError` にする
 * （`Date` からは `Month.fromDate` で取る）。
 * 文字列は、年月・日付・日時を受け付け、月の部分を取る。日付・日時は `closingDay` で何月分かを決められ、
 * 日時の扱い（`Z` 付き・オフセット付き・`dayStartHour`）は `YearMonth.from` と同じ。
 * 数字だけの文字列（`'12'`）は `RangeError`
 * @param value 数か文字列
 * @param options 文字列を読むときのオプションと締め日
 * @returns 月
 * @throws {RangeError} 月にできない場合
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
