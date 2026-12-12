import { toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 週番号
 * @param week 週
 * @returns 1〜53
 */
export default function getWeek(week: Week): number {
  return toWeekParts(week).week;
}
