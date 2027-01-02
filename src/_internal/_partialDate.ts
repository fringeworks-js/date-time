import type { PartialDate } from '../PartialDate/types';
import { isCalendarDate } from './_calendarDate';
import { isYearNumber } from './_fiscal';
import { isYearMonth } from './_yearMonth';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const PARTIAL_DATE = 'PartialDate';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const PARTIAL_DATE_EXPECTED =
  '"YYYY", "YYYY-MM" or "YYYY-MM-DD" (years 0001-9999)';

/**
 * 4桁の年の文字列
 */
const YEAR_PATTERN = /^\d{4}$/;

/**
 * どこまで分かっているか
 */
export type PartialDatePrecision = 'year' | 'month' | 'day';

/**
 * 年や年月までしか分からない日付が、どこまで分かっているか（確かめた値を受け取る）
 * 持つ形の長さで見分ける（`'2026'` は4文字、`'2026-12'` は7文字、`'2026-12-03'` は10文字）
 * @param partialDate 年や年月までしか分からない日付
 */
export function getPartialDatePrecision(
  partialDate: PartialDate,
): PartialDatePrecision {
  if (partialDate.length === 4) {
    return 'year';
  }
  return partialDate.length === 7 ? 'month' : 'day';
}

/**
 * 持つ形で、実在する値か
 * @param value 値
 */
export function isPartialDate(value: unknown): value is PartialDate {
  if (typeof value !== 'string') {
    return false;
  }
  if (YEAR_PATTERN.test(value)) {
    return isYearNumber(Number(value));
  }
  return isYearMonth(value) || isCalendarDate(value);
}
