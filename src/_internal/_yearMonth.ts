import type { YearMonth } from '../YearMonth/types';
import { MAX_YEAR, MIN_YEAR } from './_civil';
import { createOutOfRangeError } from './_errors';
import { formatYearMonth } from './_format';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const YEAR_MONTH = 'YearMonth';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const YEAR_MONTH_EXPECTED = '"YYYY-MM" (years 0001-9999)';

/**
 * 年月の持つ形
 */
const YEAR_MONTH_PATTERN = /^(\d{4})-(\d{2})$/;

/**
 * 持つ形（`'YYYY-MM'`）の長さ
 * 年月・日付・日時を受け付ける関数で、年月かを見分けるのに使う（日付・日時はこれより長い）
 */
export const YEAR_MONTH_LENGTH = 7;

/**
 * 年・月
 */
export type YearMonthParts = {
  year: number;
  month: number;
};

/**
 * 年・月が正しい範囲か（年は 0001〜9999）
 */
export function isValidYearMonthParts(year: number, month: number): boolean {
  return (
    Number.isInteger(year) &&
    Number.isInteger(month) &&
    year >= MIN_YEAR &&
    year <= MAX_YEAR &&
    month >= 1 &&
    month <= 12
  );
}

/**
 * 持つ形で、正しい年月か
 * @param value 値
 */
export function isYearMonth(value: unknown): value is YearMonth {
  if (typeof value !== 'string') {
    return false;
  }
  const match = YEAR_MONTH_PATTERN.exec(value);
  return (
    match !== null && isValidYearMonthParts(Number(match[1]), Number(match[2]))
  );
}

/**
 * 年月を年・月にする（確かめた値を受け取るので、形は確かめない）
 * @param yearMonth 年月
 */
export function toYearMonthParts(yearMonth: YearMonth): YearMonthParts {
  return {
    year: Number(yearMonth.slice(0, 4)),
    month: Number(yearMonth.slice(5, 7)),
  };
}

/**
 * 年・月を年月にする（確かめた値を受け取る）
 * @param parts 年・月
 */
export function fromYearMonthParts({ year, month }: YearMonthParts): YearMonth {
  return formatYearMonth(year, month) as YearMonth;
}

/**
 * 年月を、0000年1月からの通しの月の数にする
 * @param parts 年・月
 */
export function toMonthNumber({ year, month }: YearMonthParts): number {
  return year * 12 + month - 1;
}

/**
 * 通しの月の数を年・月にする。0001〜9999 年を外れたら `RangeError`
 * @param monthNumber 0000年1月からの通しの月の数
 * @param kind 範囲を外れたときのエラーに出す値の種類の名前
 */
export function fromMonthNumberChecked(
  monthNumber: number,
  kind: string,
): YearMonthParts {
  const year = Math.floor(monthNumber / 12);
  if (year < MIN_YEAR || year > MAX_YEAR) {
    throw createOutOfRangeError(kind);
  }
  return { year, month: monthNumber - year * 12 + 1 };
}

/**
 * 通しの月の数を年・月にする（範囲は確かめない）
 * @param monthNumber 0000年1月からの通しの月の数
 */
export function fromMonthNumber(monthNumber: number): YearMonthParts {
  const year = Math.floor(monthNumber / 12);
  return { year, month: monthNumber - year * 12 + 1 };
}
