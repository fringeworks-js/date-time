import {
  getFiscalMonthOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 年月が年度の何か月目か
 *
 * 4月始まり（デフォルト）なら、`'2026-04'` は 1、`'2027-03'` は 12。
 * @param yearMonth 年月
 * @param options 年度の定義（`startMonth` を使う）
 * @returns 1〜12
 */
export default function getFiscalMonth(
  yearMonth: YearMonth,
  options: FiscalYearOptions = {},
): number {
  return getFiscalMonthOf(
    toYearMonthParts(yearMonth),
    validateFiscalYearOptions(options),
  );
}
