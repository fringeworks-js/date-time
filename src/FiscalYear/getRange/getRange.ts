import { validateClosingDay } from '../../_internal/_closingDay';
import {
  FISCAL_YEAR,
  assertYearNumber,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { getFiscalDateRange } from '../../_internal/_fiscalQuarter';
import type { Bounded as BoundedDateRange } from '../../DateRange/types';
import type { ClosingDayOptions, FiscalYearOptions } from '../../types';
import type { FiscalYear } from '../types';

/**
 * 年度の日付の範囲（両端を含む）
 *
 * 4月始まりの2026年度は `{ start: '2026-04-01', end: '2027-03-31' }`。
 * `closingDay` を指定すると、締め日を基準にした期間になる（20日締めなら `2026-03-21`〜`2027-03-20`）。
 * @param fiscalYear 年度
 * @param options 年度の定義と締め日
 * @returns `{ start, end }`（両端を含む）
 * @throws {RangeError} 年度が不正な場合や、範囲が 0001〜9999 年に収まらない場合
 */
export default function getRange(
  fiscalYear: FiscalYear,
  options: FiscalYearOptions & ClosingDayOptions = {},
): BoundedDateRange {
  assertYearNumber(fiscalYear, FISCAL_YEAR);
  return getFiscalDateRange(
    fiscalYear,
    0,
    12,
    validateFiscalYearOptions(options),
    validateClosingDay(options),
  );
}
