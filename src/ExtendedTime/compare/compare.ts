import type { ExtendedTime } from '../types';

/**
 * 2つの24時を超える時刻を比較する
 *
 * `Array#sort` の比較関数としてそのまま渡すことができる。
 * @param a 24時を超える時刻
 * @param b 24時を超える時刻
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: ExtendedTime, b: ExtendedTime): -1 | 0 | 1 {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}
