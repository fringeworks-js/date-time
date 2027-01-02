import { fromParts } from '../../_internal/_calendarDate';
import { DATE_TIME, toWallClock } from '../../_internal/_dateTime';
import {
  toDateParts,
  validateDayStartHour,
} from '../../_internal/_dayBoundary';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DayBoundaryOptions } from '../../types';
import type { DateTime } from '../types';

/**
 * 日時が属する日付
 *
 * `dayStartHour` を指定すると、その時刻より前は前日になる（`{ dayStartHour: 4 }` なら `2026-12-04T01:30` は 12月3日）。
 * @param dateTime 日時
 * @param options 日付が変わる時刻のオプション
 * @returns 日付
 * @throws {RangeError} `dayStartHour` が不正な場合や、0001年1月1日より前になる場合
 */
export default function toCalendarDate(
  dateTime: DateTime,
  options: Pick<DayBoundaryOptions, 'dayStartHour'> = {},
): CalendarDate {
  return fromParts(
    toDateParts(
      toWallClock(dateTime),
      validateDayStartHour(options.dayStartHour),
      DATE_TIME,
    ),
  );
}
