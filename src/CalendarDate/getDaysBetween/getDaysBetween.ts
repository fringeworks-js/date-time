import { toDayNumberOf } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 2つの日付の日数の差（`end - start`）
 * `end` が `start` より前なら負の数になる
 * @param start 始まりの日付
 * @param end 終わりの日付
 * @returns 日数の差
 */
export default function getDaysBetween(
  start: CalendarDate,
  end: CalendarDate,
): number {
  return toDayNumberOf(end) - toDayNumberOf(start);
}
