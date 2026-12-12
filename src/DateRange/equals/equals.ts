import { equalsRanges } from '../../_internal/_range';
import type { DateRange } from '../types';

/**
 * 2つの範囲が等しいか（範囲はオブジェクトなので `===` で比べられない）
 * @param a 日付の範囲
 * @param b 日付の範囲
 * @returns 始まりと終わりが同じなら `true`
 */
export default function equals(a: DateRange, b: DateRange): boolean {
  return equalsRanges(a, b);
}
