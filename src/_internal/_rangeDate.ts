import type { CalendarDate } from '../CalendarDate/types';
import { fromParts } from './_calendarDate';
import { MAX_YEAR, fromDayNumber } from './_civil';
import { createOutOfRangeError } from './_errors';

/**
 * 通し日数の次の日の日付。9999年を超えたら `RangeError`
 * @param dayNumber 通し日数
 * @param kind エラーのメッセージに出す値の種類の名前
 */
export function nextDateOf(dayNumber: number, kind: string): CalendarDate {
  const parts = fromDayNumber(dayNumber + 1);
  if (parts.year > MAX_YEAR) {
    throw createOutOfRangeError(kind);
  }
  return fromParts(parts);
}
