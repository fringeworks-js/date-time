import type { DateParts } from './_civil';
import { MAX_YEAR, MIN_YEAR } from './_civil';
import { createInvalidValueError, createOutOfRangeError } from './_errors';

/**
 * 年・月・日の0時のローカルの `Date` を作る
 * `new Date(year, ...)` は 0〜99 年を 1900 年代として読むので、`setFullYear` で年を入れる
 * @param parts 年・月・日
 */
export function createLocalDate({ year, month, day }: DateParts): Date {
  const date = new Date(2000, 0, 1);
  date.setFullYear(year, month - 1, day);
  return date;
}

/**
 * 年・月・日の UTC の0時の `Date` を作る
 * @param parts 年・月・日
 */
export function createUtcDate({ year, month, day }: DateParts): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

/**
 * `Date` を、ローカルか UTC の年・月・日として読む
 * @param date 読む `Date`
 * @param utc UTC で読むか
 * @param kind エラーのメッセージに出す値の種類の名前
 */
export function readDate(date: Date, utc: boolean, kind: string): DateParts {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw createInvalidValueError(kind, date, 'a valid Date');
  }
  const year = utc ? date.getUTCFullYear() : date.getFullYear();
  if (year < MIN_YEAR || year > MAX_YEAR) {
    throw createOutOfRangeError(kind);
  }
  return {
    year,
    month: (utc ? date.getUTCMonth() : date.getMonth()) + 1,
    day: utc ? date.getUTCDate() : date.getDate(),
  };
}
