import { compareRanges } from '../../_internal/_range';
import type { DateTimeRange } from '../types';

/**
 * 2つの範囲を比較する（開始、終了の順）
 *
 * 開始のない範囲は最も前、終了のない範囲は最も後になる。
 * `Array#sort` の比較関数としてそのまま渡すことができる。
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
