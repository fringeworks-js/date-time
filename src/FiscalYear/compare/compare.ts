import type { FiscalYear } from '../types';

/**
 * 2つの年度の前後を比べる
 * `Array#sort` の比較の関数としてそのまま渡せる
 * @param a 年度
 * @param b 年度
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: FiscalYear, b: FiscalYear): -1 | 0 | 1 {
  return Math.sign(a - b) as -1 | 0 | 1;
}
