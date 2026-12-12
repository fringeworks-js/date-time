import { toMondayDayNumber, toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 2つの週の差（`end - start`）
 * `end` が `start` より前なら負の数になる
 * @param start 始まりの週
 * @param end 終わりの週
 * @returns 週の差
 */
export default function getWeeksBetween(start: Week, end: Week): number {
  return (
    (toMondayDayNumber(toWeekParts(end)) -
      toMondayDayNumber(toWeekParts(start))) /
    7
  );
}
