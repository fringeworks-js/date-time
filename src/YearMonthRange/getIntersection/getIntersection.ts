import { intersectInclusive } from '../../_internal/_range';
import type { Bounded, YearMonthRange } from '../types';

/**
 * 2つの範囲の重なった部分
 * @param a 年月の範囲
 * @param b 年月の範囲
 * @returns 重なった部分の範囲。重ならなければ `undefined`
 */
function getIntersection(a: Bounded, b: YearMonthRange): Bounded | undefined;
function getIntersection(a: YearMonthRange, b: Bounded): Bounded | undefined;
function getIntersection(
  a: YearMonthRange,
  b: YearMonthRange,
): YearMonthRange | undefined;
function getIntersection(
  a: YearMonthRange,
  b: YearMonthRange,
): YearMonthRange | undefined {
  return intersectInclusive(a, b) as YearMonthRange | undefined;
}

export default getIntersection;
