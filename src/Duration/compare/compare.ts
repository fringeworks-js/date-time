import type { Duration } from '../types';

/**
 * 2つの長さを比べる
 * `Array#sort` の比較の関数としてそのまま渡せる（`durations.sort(Duration.compare)`）
 * @param a 長さ
 * @param b 長さ
 * @returns `a` が短ければ `-1`、同じなら `0`、長ければ `1`
 */
export default function compare(a: Duration, b: Duration): -1 | 0 | 1 {
  return Math.sign(a - b) as -1 | 0 | 1;
}
