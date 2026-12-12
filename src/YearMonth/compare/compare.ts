import type { YearMonth } from '../types';

/**
 * 2つの年月の前後を比べる
 * `Array#sort` の比較の関数としてそのまま渡せる（`months.sort(YearMonth.compare)`）。
 * 年月は文字列のまま `<`・`>` でも比べられる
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
