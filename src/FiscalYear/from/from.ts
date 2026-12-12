import {
  FISCAL_YEAR,
  checkYearNumber,
  getFiscalYearOf,
  isYearNumber,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { parseMonthOf } from '../../_internal/_fiscalMonth';
import { createNotYearError, readYearString } from '../../_internal/_year';
import type {
  ClosingDayOptions,
  FiscalYearOptions,
  ParseOptions,
} from '../../types';
import type { FiscalYear } from '../types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED = '"YYYY", "YYYY-MM", a date or a date-time (years 0001-9999)';

/**
 * 数・文字列を確かめて、年度にする
 *
 * 数と4桁の文字列（`'2026'`）は、年度の数としてそのまま受け付ける。
 * 年月・日付・日時の文字列は、どの年度かを返す（4月始まりなら `'2026-03-15'` は 2025年度）。
 * 日付・日時は `closingDay` で何月分かを決めてから年度を出し、`dayStartHour`・`timeZone` も考える
 * @param value 数か文字列
 * @param options 年度の定義、締め日、文字列を読むときのオプション
 * @returns 年度
 * @throws {RangeError} 年度にできない場合
 */
export default function from(
  value: number | string,
  options: FiscalYearOptions & ClosingDayOptions & ParseOptions = {},
): FiscalYear {
  const definition = validateFiscalYearOptions(options);
  if (typeof value === 'number') {
    if (!isYearNumber(value)) {
      throw createNotYearError(FISCAL_YEAR, value);
    }
    return value;
  }
  if (typeof value !== 'string') {
    throw createNotYearError(FISCAL_YEAR, value);
  }
  const year = readYearString(value);
  if (year !== undefined) {
    if (!isYearNumber(year)) {
      throw createNotYearError(FISCAL_YEAR, value);
    }
    return year;
  }
  const month = parseMonthOf(
    value,
    { kind: FISCAL_YEAR, expected: EXPECTED },
    options,
  );
  return checkYearNumber(getFiscalYearOf(month, definition), FISCAL_YEAR);
}
