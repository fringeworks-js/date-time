import type { Week } from '../types';

/**
 * 2つの週の前後を比べる
 * `Array#sort` の比較の関数としてそのまま渡せる。文字列のまま `<`・`>` でも比べられる
 * @param a 週
 * @param b 週
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: Week, b: Week): -1 | 0 | 1 {
  if (a < b) {
    return -1;
  }
  return a > b ? 1 : 0;
}
