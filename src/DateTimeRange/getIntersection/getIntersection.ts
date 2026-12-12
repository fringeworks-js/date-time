import { intersectExclusive } from '../../_internal/_range';
import type { Bounded, DateTimeRange } from '../types';

/**
 * 2つの範囲の重なった部分
 * @param a 日時の範囲
 * @param b 日時の範囲
 * @returns 重なった部分の範囲。長さのある重なりが無ければ `undefined`
 */
function getIntersection(a: Bounded, b: DateTimeRange): Bounded | undefined;
function getIntersection(a: DateTimeRange, b: Bounded): Bounded | undefined;
function getIntersection(
  a: DateTimeRange,
  b: DateTimeRange,
): DateTimeRange | undefined;
function getIntersection(
  a: DateTimeRange,
  b: DateTimeRange,
): DateTimeRange | undefined {
  return intersectExclusive(a, b) as DateTimeRange | undefined;
}

export default getIntersection;
