import { toDayNumberOf } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 2つの日付の間の日数（`end - start`）
 *
 * `end` が `start` より前なら負の数になる。
 * @param start 開始日
 * @param end 終了日
 * @returns 日数
 */
export default function getDaysBetween(
  start: CalendarDate,
  end: CalendarDate,
): number {
  return toDayNumberOf(end) - toDayNumberOf(start);
}
