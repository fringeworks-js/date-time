import type { CalendarDate } from '../types';

/**
 * 2つの日付を比較する
 *
 * `Array#sort` の比較関数としてそのまま渡すことができる（`dates.sort(CalendarDate.compare)`）。
 * 日付は文字列のまま `<`・`>` でも比較できる。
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
