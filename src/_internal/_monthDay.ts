import type { MonthDay } from '../MonthDay/types';
import type { LeapDayOptions } from '../types';
import type { DateParts } from './_civil';
import { getDaysInMonth } from './_civil';
import { createInvalidOptionError } from './_errors';
import { pad } from './_format';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const MONTH_DAY = 'MonthDay';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const MONTH_DAY_EXPECTED = '"MM-DD" (an existing month and day)';

/**
 * 月・日
 */
export type MonthDayParts = {
  month: number;
  day: number;
};

/**
 * 持つ形
 */
const MONTH_DAY_PATTERN = /^(\d{2})-(\d{2})$/;

/**
 * `from` が受け付ける月日の文字列（`'--12-03'` も受け付ける）
 */
const MONTH_DAY_STRING_PATTERN = /^(?:--)?(\d{2})-(\d{2})$/;

/**
 * その月の最大の日数（2月は 29）
 * @param month 月（1〜12）
 */
export function getMaxDayOfMonth(month: number): number {
  // 2000年はうるう年なので、2月は 29 になる
  return getDaysInMonth(2000, month);
}

/**
 * 月・日が、どこかの年に実在する月日か（2月29日は正しい）
 */
export function isValidMonthDayParts(month: number, day: number): boolean {
  return (
    Number.isInteger(month) &&
    Number.isInteger(day) &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= getMaxDayOfMonth(month)
  );
}

/**
 * 持つ形で、どこかの年に実在する月日か
 * @param value 値
 */
export function isMonthDay(value: unknown): value is MonthDay {
  if (typeof value !== 'string') {
    return false;
  }
  const match = MONTH_DAY_PATTERN.exec(value);
  return (
    match !== null && isValidMonthDayParts(Number(match[1]), Number(match[2]))
  );
}

/**
 * `from` が受け付ける月日の文字列を読む。形が違えば `undefined`（実在するかは確かめない）
 * @param value 文字列
 */
export function readMonthDayString(value: string): MonthDayParts | undefined {
  const match = MONTH_DAY_STRING_PATTERN.exec(value);
  return match ? { month: Number(match[1]), day: Number(match[2]) } : undefined;
}

/**
 * 月日を月・日にする（確かめた値を受け取る）
 * @param monthDay 月日
 */
export function toMonthDayParts(monthDay: MonthDay): MonthDayParts {
  return {
    month: Number(monthDay.slice(0, 2)),
    day: Number(monthDay.slice(3, 5)),
  };
}

/**
 * 月・日を月日にする（確かめた値を受け取る）
 * @param parts 月・日
 */
export function fromMonthDayParts({ month, day }: MonthDayParts): MonthDay {
  return `${pad(month)}-${pad(day)}` as MonthDay;
}

/**
 * 2月29日の扱いを確かめる（デフォルトは `'feb28'`）
 * @param options 2月29日のオプション
 */
export function validateLeapDay(options: LeapDayOptions): 'feb28' | 'mar1' {
  const { leapDay = 'feb28' } = options;
  if (leapDay !== 'feb28' && leapDay !== 'mar1') {
    throw createInvalidOptionError('leapDay', leapDay, "'feb28' or 'mar1'");
  }
  return leapDay;
}

/**
 * 月日を、ある年の日付にする（年の範囲は確かめない）
 * 2月29日は、うるう年でない年には `leapDay` に従って2月28日か3月1日にする
 * @param parts 月・日
 * @param year 年
 * @param leapDay 2月29日の扱い（確かめた値）
 */
export function resolveMonthDay(
  { month, day }: MonthDayParts,
  year: number,
  leapDay: 'feb28' | 'mar1',
): DateParts {
  if (month === 2 && day === 29 && getDaysInMonth(year, 2) === 28) {
    return leapDay === 'feb28'
      ? { year, month: 2, day: 28 }
      : { year, month: 3, day: 1 };
  }
  return { year, month, day };
}
