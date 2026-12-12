import type { Week } from '../Week/types';
import { fromDayNumberChecked } from './_calendarDate';
import {
  MAX_YEAR,
  MIN_YEAR,
  fromDayNumber,
  getDayOfWeek,
  isLeapYear,
  toDayNumber,
} from './_civil';
import { createOutOfRangeError } from './_errors';
import { pad } from './_format';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const WEEK = 'Week';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const WEEK_EXPECTED =
  '"YYYY-Www" (an existing ISO week, years 0001-9999)';

/**
 * 週の持つ形
 */
const WEEK_PATTERN = /^(\d{4})-W(\d{2})$/;

/**
 * 週の年と週番号
 */
export type WeekParts = {
  weekYear: number;
  week: number;
};

/**
 * その年の ISO の週の数（52 か 53）
 * 1月1日が木曜の年と、1月1日が水曜のうるう年が53週
 * @param weekYear 週の年
 */
export function getWeeksInYear(weekYear: number): number {
  const dayOfWeek = getDayOfWeek(toDayNumber(weekYear, 1, 1));
  return dayOfWeek === 4 || (dayOfWeek === 3 && isLeapYear(weekYear)) ? 53 : 52;
}

/**
 * 週の年と週番号が正しいか（年は 0001〜9999）
 */
export function isValidWeekParts(weekYear: number, week: number): boolean {
  return (
    Number.isInteger(weekYear) &&
    Number.isInteger(week) &&
    weekYear >= MIN_YEAR &&
    weekYear <= MAX_YEAR &&
    week >= 1 &&
    week <= getWeeksInYear(weekYear)
  );
}

/**
 * 持つ形で、その年に実在する週か
 * @param value 値
 */
export function isWeek(value: unknown): value is Week {
  if (typeof value !== 'string') {
    return false;
  }
  const match = WEEK_PATTERN.exec(value);
  return match !== null && isValidWeekParts(Number(match[1]), Number(match[2]));
}

/**
 * 週を週の年と週番号にする（確かめた値を受け取る）
 * @param week 週
 */
export function toWeekParts(week: Week): WeekParts {
  return { weekYear: Number(week.slice(0, 4)), week: Number(week.slice(6, 8)) };
}

/**
 * 週の年と週番号を週にする（確かめた値を受け取る）
 * @param parts 週の年と週番号
 */
export function fromWeekParts({ weekYear, week }: WeekParts): Week {
  return `${pad(weekYear, 4)}-W${pad(week)}` as Week;
}

/**
 * 週の月曜の通し日数
 * @param parts 週の年と週番号
 */
export function toMondayDayNumber({ weekYear, week }: WeekParts): number {
  const january4 = toDayNumber(weekYear, 1, 4);
  return january4 - (getDayOfWeek(january4) - 1) + (week - 1) * 7;
}

/**
 * 通し日数の日がどの週か（範囲は確かめない）
 * その週の木曜がある年が週の年になる
 * @param dayNumber 通し日数
 */
export function getWeekOf(dayNumber: number): WeekParts {
  const thursday = dayNumber + 4 - getDayOfWeek(dayNumber);
  const weekYear = fromDayNumber(thursday).year;
  const week = Math.floor((thursday - toDayNumber(weekYear, 1, 1)) / 7) + 1;
  return { weekYear, week };
}

/**
 * 通し日数の日がどの週か。週の年が 0001〜9999 を外れたら `RangeError`
 * @param dayNumber 通し日数
 */
export function getWeekOfChecked(dayNumber: number): Week {
  const parts = getWeekOf(dayNumber);
  if (parts.weekYear < MIN_YEAR || parts.weekYear > MAX_YEAR) {
    throw createOutOfRangeError(WEEK);
  }
  return fromWeekParts(parts);
}

/**
 * 週の何日目かの日付（範囲を外れたら `RangeError`）
 * @param parts 週の年と週番号
 * @param dayOfWeek 曜日（1〜7）
 */
export function getDateOfWeek(parts: WeekParts, dayOfWeek: number) {
  return fromDayNumberChecked(toMondayDayNumber(parts) + dayOfWeek - 1);
}
