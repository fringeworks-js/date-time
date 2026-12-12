/**
 * 年月の長さ（月の整数。`15` が1年3か月）
 * 年・月の組で、1年 = 12か月として数える。負の数も表せる。
 * 数なので、`a + b` で足し、`<` で比べられる。日付に足すときは `CalendarDate.add(d, { months: span })` と書ける
 */
export type YearMonthDuration = number;
