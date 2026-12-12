import { intersectInclusive } from '../../_internal/_range';
import type { Bounded, DateRange } from '../types';

/**
 * 2つの範囲の重なった部分
 * @param a 日付の範囲
 * @param b 日付の範囲
 * @returns 重なった部分の範囲。重ならなければ `undefined`
 */
function getIntersection(a: Bounded, b: DateRange): Bounded | undefined;
function getIntersection(a: DateRange, b: Bounded): Bounded | undefined;
function getIntersection(a: DateRange, b: DateRange): DateRange | undefined;
function getIntersection(a: DateRange, b: DateRange): DateRange | undefined {
  return intersectInclusive(a, b) as DateRange | undefined;
}

export default getIntersection;
