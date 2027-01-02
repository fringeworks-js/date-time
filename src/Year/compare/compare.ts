import type { Year } from '../types';

/**
 * 2つの年を比較する
 *
 * `Array#sort` の比較関数としてそのまま渡すことができる（`years.sort(Year.compare)`）。
 * @param a 年
 * @param b 年
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: Year, b: Year): -1 | 0 | 1 {
  return Math.sign(a - b) as -1 | 0 | 1;
}
