import type { Time } from '../types';

/**
 * 2つの時刻を比較する
 *
 * `Array#sort` の比較関数としてそのまま渡すことができる（`times.sort(Time.compare)`）。
 * @param a 時刻
 * @param b 時刻
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: Time, b: Time): -1 | 0 | 1 {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}
