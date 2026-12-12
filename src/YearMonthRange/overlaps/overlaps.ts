import { intersectInclusive } from '../../_internal/_range';
import type { YearMonthRange } from '../types';

/**
 * 2つの範囲が重なるか（1か月でも共通の月があるか）
 * @param a 年月の範囲
 * @param b 年月の範囲
 * @returns 重なれば `true`
 */
export default function overlaps(
  a: YearMonthRange,
  b: YearMonthRange,
): boolean {
  return intersectInclusive(a, b) !== undefined;
}
