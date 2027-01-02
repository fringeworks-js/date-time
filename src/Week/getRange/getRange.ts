import type { Bounded as BoundedDateRange } from '../../DateRange/types';
import { getDateOfWeek, toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 週の日付の範囲（月曜〜日曜。両端を含む）
 * @param week 週
 * @returns `{ start, end }`（両端を含む）
 * @throws {RangeError} 0001〜9999 年に収まらない場合
 */
export default function getRange(week: Week): BoundedDateRange {
  const parts = toWeekParts(week);
  return { start: getDateOfWeek(parts, 1), end: getDateOfWeek(parts, 7) };
}
