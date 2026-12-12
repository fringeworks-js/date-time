import {
  fromDayNumberChecked,
  toDayNumberOf,
} from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 2つの日付の間の日付を、1日ずつ順に返す（両端を含む）
 * `start` が `end` より後なら入れ替え、前の日付から順に返す
 * @param start 始まりの日付
 * @param end 終わりの日付
 * @returns 日付を返す generator
 */
export default function* iterate(
  start: CalendarDate,
  end: CalendarDate,
): Generator<CalendarDate, void, undefined> {
  const [first, last] = start <= end ? [start, end] : [end, start];
  const lastDayNumber = toDayNumberOf(last);
  for (
    let dayNumber = toDayNumberOf(first);
    dayNumber <= lastDayNumber;
    dayNumber += 1
  ) {
    yield fromDayNumberChecked(dayNumber);
  }
}
