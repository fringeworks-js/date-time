import { equalsRanges } from '../../_internal/_range';
import type { YearMonthRange } from '../types';

/**
 * 2つの範囲が等しいかどうか（範囲はオブジェクトなので `===` で比較できない）
 * @param a 年月の範囲
 * @param b 年月の範囲
 * @returns 開始と終了が同じなら `true`
 */
export default function equals(a: YearMonthRange, b: YearMonthRange): boolean {
  return equalsRanges(a, b);
}
