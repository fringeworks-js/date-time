import type { Duration } from '../types';

/**
 * 2つの時間の長さを比較する
 *
 * `Array#sort` の比較関数としてそのまま渡すことができる（`durations.sort(Duration.compare)`）。
 * @param a 時間の長さ（ミリ秒）
 * @param b 時間の長さ（ミリ秒）
 * @returns `a` が短ければ `-1`、同じなら `0`、長ければ `1`
 */
export default function compare(a: Duration, b: Duration): -1 | 0 | 1 {
  return Math.sign(a - b) as -1 | 0 | 1;
}
