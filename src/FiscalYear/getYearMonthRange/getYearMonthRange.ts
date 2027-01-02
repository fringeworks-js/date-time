import {
  FISCAL_YEAR,
  assertYearNumber,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { getFiscalYearMonthRange } from '../../_internal/_fiscalQuarter';
import { YEAR_MONTH } from '../../_internal/_yearMonth';
import type { FiscalYearOptions } from '../../types';
import type { Bounded as BoundedYearMonthRange } from '../../YearMonthRange/types';
import type { FiscalYear } from '../types';

/**
 * 年度の年月の範囲（両端を含む）
 *
 * 4月始まりの2026年度は `{ start: '2026-04', end: '2027-03' }`。
 * @param fiscalYear 年度
 * @param options 年度の定義
 * @returns `{ start, end }`（両端を含む）
 * @throws {RangeError} 年度が不正な場合や、範囲が 0001〜9999 年に収まらない場合
 */
export default function getYearMonthRange(
  fiscalYear: FiscalYear,
  options: FiscalYearOptions = {},
): BoundedYearMonthRange {
  assertYearNumber(fiscalYear, FISCAL_YEAR);
  return getFiscalYearMonthRange(
    fiscalYear,
    0,
    12,
    validateFiscalYearOptions(options),
    YEAR_MONTH,
  );
}
