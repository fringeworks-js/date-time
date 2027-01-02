import { equalsRanges } from '../../_internal/_range';
import type { TimeRange } from '../types';

/**
 * 2つの範囲の値が同じかどうか
 *
 * `'00:00:00'`〜`'00:00:00'` と `null`〜`null` はどちらも終日だが、値が異なるので `false`。
 * @param a 時刻の範囲
 * @param b 時刻の範囲
 * @returns 開始と終了が同じなら `true`
 */
export default function equals(a: TimeRange, b: TimeRange): boolean {
  return equalsRanges(a, b);
}
