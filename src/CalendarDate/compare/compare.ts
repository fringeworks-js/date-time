import type { CalendarDate } from '../types';

/**
 * 2つの日付の前後を比べる
 * `Array#sort` の比較の関数としてそのまま渡せる（`dates.sort(CalendarDate.compare)`）。
 * 日付は文字列のまま `<`・`>` でも比べられる
 * @param a 日付
 * @param b 日付
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: CalendarDate, b: CalendarDate): -1 | 0 | 1 {
  if (a < b) {
    return -1;
  }
  return a > b ? 1 : 0;
}
