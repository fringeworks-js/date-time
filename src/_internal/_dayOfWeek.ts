import type { DayOfWeek } from '../DayOfWeek/types';
import type { WeekStartOptions } from '../types';
import { createInvalidOptionError, createInvalidValueError } from './_errors';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const DAY_OF_WEEK = 'DayOfWeek';

/**
 * 曜日の説明（エラーのメッセージに使う）
 */
const DAY_OF_WEEK_EXPECTED = 'an integer from 1 (Monday) to 7 (Sunday)';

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
      `${DAY_OF_WEEK_EXPECTED}, or 0 for Sunday`,
    );
  }
  return (value === 0 ? 7 : value) as DayOfWeek;
}

/**
 * 曜日（1〜7 の整数）か
 * @param value 値
 */
export function isDayOfWeek(value: unknown): value is DayOfWeek {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 7
  );
}

/**
 * 曜日の値（1〜7）を確かめる
 * @param value 値
 * @param kind エラーのメッセージに出す値の種類・引数の名前
 */
export function assertDayOfWeek(
  value: unknown,
  kind = DAY_OF_WEEK,
): asserts value is DayOfWeek {
  if (!isDayOfWeek(value)) {
    throw createInvalidValueError(kind, value, DAY_OF_WEEK_EXPECTED);
  }
}

/**
 * 週の始まりのオプションを確かめる（デフォルトは日曜の 7）
 * @param options 週の最初の曜日のオプション
 */
export function validateWeekStart(options: WeekStartOptions): DayOfWeek {
  return normalizeDayOfWeek(options.weekStartsOn ?? 7, 'weekStartsOn');
}
