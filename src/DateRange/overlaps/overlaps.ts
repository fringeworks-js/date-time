import { intersectInclusive } from '../../_internal/_range';
import type { DateRange } from '../types';

/**
 * 2つの範囲が重なるか（1日でも共通の日があるか）
 * @param a 日付の範囲
 * @param b 日付の範囲
 * @returns 重なれば `true`
 */
export default function overlaps(a: DateRange, b: DateRange): boolean {
  return intersectInclusive(a, b) !== undefined;
}
