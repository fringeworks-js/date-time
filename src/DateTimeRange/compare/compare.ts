import { compareRanges } from '../../_internal/_range';
import type { DateTimeRange } from '../types';

/**
 * 2つの範囲の前後を比べる（始まり、次に終わりの順）
 * 開いた始まりは最も前、開いた終わりは最も後として並べる。
 * `Array#sort` の比較の関数としてそのまま渡せる
 * @param a 日時の範囲
 * @param b 日時の範囲
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(
  a: DateTimeRange,
  b: DateTimeRange,
): -1 | 0 | 1 {
  return compareRanges(a, b);
}
