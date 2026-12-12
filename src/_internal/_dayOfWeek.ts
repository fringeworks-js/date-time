import { createInvalidOptionError } from './_errors';
import type { DayOfWeek } from './_types';

/**
 * 曜日を確かめ、ISO 8601 の 1〜7 にする
 * `Date#getDay()` と同じ `0` も日曜（7）として受け付ける
 * @param value 曜日
 * @param name エラーのメッセージに出す引数・オプションの名前
 */
export function normalizeDayOfWeek(value: number, name: string): DayOfWeek {
  if (!Number.isInteger(value) || value < 0 || value > 7) {
    throw createInvalidOptionError(
      name,
      value,
      'an integer from 1 (Monday) to 7 (Sunday), or 0 for Sunday',
    );
  }
  return (value === 0 ? 7 : value) as DayOfWeek;
}
