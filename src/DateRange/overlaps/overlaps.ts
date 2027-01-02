import { intersectInclusive } from '../../_internal/_range';
import type { DateRange } from '../types';

/**
 * 2つの範囲が重なるかどうか（共通の日が1日でもあるか）
 * @param a 日付の範囲
 * @param b 日付の範囲
 * @returns 重なれば `true`
 */
export default function overlaps(a: DateRange, b: DateRange): boolean {
  return intersectInclusive(a, b) !== undefined;
}
