import { intersectInclusive } from '../../_internal/_range';
import type { YearMonthRange } from '../types';

/**
 * 2つの範囲が重なるかどうか（共通の月が1か月でもあるか）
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
