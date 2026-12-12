import type { CalendarDate } from '../CalendarDate/types';
import type { DateParts } from './_civil';
import {
  MAX_YEAR,
  MIN_YEAR,
  fromDayNumber,
  isValidDateParts,
  toDayNumber,
} from './_civil';
import { createOutOfRangeError } from './_errors';
import { formatDate } from './_format';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const CALENDAR_DATE = 'CalendarDate';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const CALENDAR_DATE_EXPECTED = '"YYYY-MM-DD" (years 0001-9999)';

/**
 * 日付の持つ形
 */
const CALENDAR_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * 持つ形で、実在する日付か
 * @param value 値
 */
export function isCalendarDate(value: unknown): value is CalendarDate {
  if (typeof value !== 'string') {
    return false;
  }
  const match = CALENDAR_DATE_PATTERN.exec(value);
  return (
    match !== null &&
    isValidDateParts(Number(match[1]), Number(match[2]), Number(match[3]))
  );
}

/**
 * 日付を年・月・日にする（確かめた値を受け取るので、形は確かめない）
 * @param date 日付
 */
export function toParts(date: CalendarDate): DateParts {
  return {
    year: Number(date.slice(0, 4)),
    month: Number(date.slice(5, 7)),
    day: Number(date.slice(8, 10)),
  };
}

/**
 * 年・月・日を日付にする（確かめた値を受け取るので、日付が実在するかは確かめない）
 * @param parts 年・月・日
 */
export function fromParts({ year, month, day }: DateParts): CalendarDate {
  return formatDate(year, month, day) as CalendarDate;
}

/**
 * 日付を 1970-01-01 からの通し日数にする
 * @param date 日付
 */
export function toDayNumberOf(date: CalendarDate): number {
  const { year, month, day } = toParts(date);
  return toDayNumber(year, month, day);
}

/**
 * 通し日数を日付にする。0001〜9999 年を外れたら `RangeError`
 * @param dayNumber 1970-01-01 からの通し日数
 */
export function fromDayNumberChecked(dayNumber: number): CalendarDate {
  const parts = fromDayNumber(dayNumber);
  if (parts.year < MIN_YEAR || parts.year > MAX_YEAR) {
    throw createOutOfRangeError(CALENDAR_DATE);
  }
  return fromParts(parts);
}
