import type { CalendarDate } from '../CalendarDate/types';
import type { MonthDay } from '../MonthDay/types';
import type { InclusiveOptions, LeapDayOptions } from '../types';
import { CALENDAR_DATE, fromParts } from './_calendarDate';
import type { DateParts } from './_civil';
import { MAX_YEAR, MIN_YEAR, toDayNumber } from './_civil';
import { createOutOfRangeError } from './_errors';
import { resolveMonthDay, toMonthDayParts, validateLeapDay } from './_monthDay';

/**
 * 日付の次（前）のその月日の日付を探す
 * 月日をある年の日付にしたものは年とともに増えるので、基準の年と、その次（前）の年だけを見ればよい
 * @param date 基準の日付
 * @param monthDay 月日
 * @param options オプション
 * @param direction 次なら `1`、前なら `-1`
 */
export function findMonthDay(
  date: DateParts,
  monthDay: MonthDay,
  options: InclusiveOptions & LeapDayOptions,
  direction: 1 | -1,
): CalendarDate {
  const leapDay = validateLeapDay(options);
  const parts = toMonthDayParts(monthDay);
  const base = toDayNumber(date.year, date.month, date.day);
  const candidate = resolveMonthDay(parts, date.year, leapDay);
  const difference =
    (toDayNumber(candidate.year, candidate.month, candidate.day) - base) *
    direction;
  if (difference > 0 || (difference === 0 && options.inclusive === true)) {
    return fromParts(candidate);
  }
  const year = date.year + direction;
  if (year < MIN_YEAR || year > MAX_YEAR) {
    throw createOutOfRangeError(CALENDAR_DATE);
  }
  return fromParts(resolveMonthDay(parts, year, leapDay));
}
