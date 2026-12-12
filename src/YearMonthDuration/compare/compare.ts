import type { YearMonthDuration } from '../types';

/**
 * 2つの年月の長さを比べる
 * `Array#sort` の比較の関数としてそのまま渡せる
 * @param a 年月の長さ
 * @param b 年月の長さ
 * @returns `a` が短ければ `-1`、同じなら `0`、長ければ `1`
 */
export default function compare(
  a: YearMonthDuration,
  b: YearMonthDuration,
): -1 | 0 | 1 {
  return Math.sign(a - b) as -1 | 0 | 1;
}
