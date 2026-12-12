import { equalsRanges } from '../../_internal/_range';
import type { TimeRange } from '../types';

/**
 * 2つの範囲が等しいか（値どうしが同じか）
 * `'00:00:00'`〜`'00:00:00'` と `null`〜`null` はどちらも終日だが、値が違うので `false`
 * @param a 時刻の範囲
 * @param b 時刻の範囲
 * @returns 始まりと終わりが同じなら `true`
 */
export default function equals(a: TimeRange, b: TimeRange): boolean {
  return equalsRanges(a, b);
}
