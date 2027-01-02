import { toMondayDayNumber, toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 2つの週の間の週数（`end - start`）
 *
 * `end` が `start` より前なら負の数になる。
 * @param start 開始の週
 * @param end 終了の週
 * @returns 週数
 */
export default function getWeeksBetween(start: Week, end: Week): number {
  return (
    (toMondayDayNumber(toWeekParts(end)) -
      toMondayDayNumber(toWeekParts(start))) /
    7
  );
}
