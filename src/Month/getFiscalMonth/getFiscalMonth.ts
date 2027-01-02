import {
  getFiscalMonthOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { assertMonth } from '../../_internal/_month';
import type { FiscalYearOptions } from '../../types';
import type { Month } from '../types';

/**
 * 月が年度の何か月目か（`YearMonth.getFiscalMonth` と同じ）
 *
 * 4月始まり（デフォルト）なら、4月は 1、3月は 12。
 * @param month 月
 * @param options 年度の定義（`startMonth` を使う。デフォルトは `4`）
 * @returns 1〜12
 * @throws {RangeError} 月・年度の定義が不正な場合
 */
export default function getFiscalMonth(
  month: Month,
  options: FiscalYearOptions = {},
): number {
  assertMonth(month);
  return getFiscalMonthOf(
    { year: 2000, month },
    validateFiscalYearOptions(options),
  );
}
