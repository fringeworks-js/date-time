import { equalsRanges } from '../../_internal/_range';
import type { YearMonthRange } from '../types';

/**
 * 2つの範囲が等しいか（範囲はオブジェクトなので `===` で比べられない）
 * @param a 年月の範囲
 * @param b 年月の範囲
 * @returns 始まりと終わりが同じなら `true`
 */
export default function equals(a: YearMonthRange, b: YearMonthRange): boolean {
  return equalsRanges(a, b);
}
