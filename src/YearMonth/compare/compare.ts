import type { YearMonth } from '../types';

/**
 * 2つの年月を比較する
 *
 * `Array#sort` の比較関数としてそのまま渡すことができる（`months.sort(YearMonth.compare)`）。
 * 年月は文字列のまま `<`・`>` でも比較できる。
 * @param a 年月
 * @param b 年月
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: YearMonth, b: YearMonth): -1 | 0 | 1 {
  if (a < b) {
    return -1;
  }
  return a > b ? 1 : 0;
}
