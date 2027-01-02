import { equalsRanges } from '../../_internal/_range';
import type { DateRange } from '../types';

/**
 * 2つの範囲が等しいかどうか（範囲はオブジェクトなので `===` で比較できない）
 * @param a 日付の範囲
 * @param b 日付の範囲
 * @returns 開始と終了が同じなら `true`
 */
export default function equals(a: DateRange, b: DateRange): boolean {
  return equalsRanges(a, b);
}
