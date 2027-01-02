import { toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 週の年
 *
 * 年末年始は暦の年と異なることがある（`'2026-W53'` の金曜は2027年1月1日）。
 * @param week 週
 * @returns 週の年
 */
export default function getWeekYear(week: Week): number {
  return toWeekParts(week).weekYear;
}
