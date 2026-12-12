import type { DateTime } from '../types';

/**
 * 2つの日時の前後を比べる
 * `Array#sort` の比較の関数としてそのまま渡せる。文字列のまま `<`・`>` でも比べられる
 * @param a 日時
 * @param b 日時
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: DateTime, b: DateTime): -1 | 0 | 1 {
  if (a < b) {
    return -1;
  }
  return a > b ? 1 : 0;
}
