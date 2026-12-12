import { fromParts } from '../../_internal/_calendarDate';
import { DATE_TIME, toWallClock } from '../../_internal/_dateTime';
import {
  toDateParts,
  validateDayStartHour,
} from '../../_internal/_dayBoundary';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../types';

/**
 * 日時がどの日か
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日にする（`{ dayStartHour: 4 }` なら `2026-12-04T01:30` は 12月3日）
 * @param dateTime 日時
 * @param options 1日の区切りのオプション
 * @returns 日付
 * @throws {RangeError} `dayStartHour` が正しくない場合や、0001年1月1日より前になる場合
 */
export default function toCalendarDate(
  dateTime: DateTime,
  options: { dayStartHour?: number } = {},
): CalendarDate {
  return fromParts(
    toDateParts(
      toWallClock(dateTime),
      validateDayStartHour(options.dayStartHour),
      DATE_TIME,
    ),
  );
}
