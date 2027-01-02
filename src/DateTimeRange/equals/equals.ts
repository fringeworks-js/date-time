import { equalsRanges } from '../../_internal/_range';
import type { DateTimeRange } from '../types';

/**
 * 2つの範囲が等しいかどうか（範囲はオブジェクトなので `===` で比較できない）
 * @param a 日時の範囲
 * @param b 日時の範囲
 * @returns 開始と終了が同じなら `true`
 */
export default function equals(a: DateTimeRange, b: DateTimeRange): boolean {
  return equalsRanges(a, b);
}
