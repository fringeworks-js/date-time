import type { Instant } from '../types';

/**
 * 2つのタイムスタンプを比較する
 *
 * `Array#sort` の比較関数としてそのまま渡すことができる。文字列のまま `<`・`>` でも比較できる。
 * @param a タイムスタンプ
 * @param b タイムスタンプ
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: Instant, b: Instant): -1 | 0 | 1 {
  if (a < b) {
    return -1;
  }
  return a > b ? 1 : 0;
}
