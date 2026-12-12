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
 * 持つ形で、実在する精度が分からない日付か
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
