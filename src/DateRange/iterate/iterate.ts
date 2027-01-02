import {
  fromDayNumberChecked,
  toDayNumberOf,
} from '../../_internal/_calendarDate';
import { assertBounded, DATE_RANGE } from '../../_internal/_range';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateRange } from '../types';

/**
 * 範囲の日付を、1日ずつ順に返す（両端を含む）
 * @param range 日付の範囲
 * @returns 日付を返す generator
 * @throws {RangeError} 開始または終了のない範囲の場合
 */
export default function* iterate(
  range: DateRange,
): Generator<CalendarDate, void, undefined> {
  assertBounded(range, DATE_RANGE);
  const last = toDayNumberOf(range.end as CalendarDate);
  for (
    let dayNumber = toDayNumberOf(range.start as CalendarDate);
    dayNumber <= last;
    dayNumber += 1
  ) {
    yield fromDayNumberChecked(dayNumber);
  }
}
