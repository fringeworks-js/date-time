import { toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 週から週番号を取得する
 * @param week 週
 * @returns 1〜53
 */
export default function getWeek(week: Week): number {
  return toWeekParts(week).week;
}
