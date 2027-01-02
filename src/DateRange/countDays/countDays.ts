import { toDayNumberOf } from '../../_internal/_calendarDate';
import { assertBounded, DATE_RANGE } from '../../_internal/_range';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateRange } from '../types';

/**
 * 範囲の日数（両端を含む。12/1〜12/7 は 7）
 * @param range 日付の範囲
 * @returns 日数
 * @throws {RangeError} 開始または終了のない範囲の場合
 */
export default function countDays(range: DateRange): number {
  assertBounded(range, DATE_RANGE);
  return (
    toDayNumberOf(range.end as CalendarDate) -
    toDayNumberOf(range.start as CalendarDate) +
    1
  );
}
