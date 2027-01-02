import {
  FISCAL_YEAR,
  assertOrdinal,
  assertYearNumber,
  getYearMonthOfFiscalMonth,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { YEAR_MONTH, fromYearMonthParts } from '../../_internal/_yearMonth';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../../YearMonth/types';
import type { FiscalYear } from '../types';

/**
 * 年度の何か月目かを指定して、年月にする（4月始まりの2026年度の1か月目は `2026-04`）
 *
 * `YearMonth.getFiscalMonth` の逆。
 * @param fiscalYear 年度
 * @param fiscalMonth 年度の何か月目か（1〜12）
 * @param options 年度の定義
 * @returns 年月
 * @throws {RangeError} 年度・月が不正な場合や、0001〜9999 年に収まらない場合
 */
export default function toYearMonth(
  fiscalYear: FiscalYear,
  fiscalMonth: number,
  options: FiscalYearOptions = {},
): YearMonth {
  assertYearNumber(fiscalYear, FISCAL_YEAR);
  assertOrdinal(fiscalMonth, 'fiscalMonth', 12);
  return fromYearMonthParts(
    getYearMonthOfFiscalMonth(
      fiscalYear,
      fiscalMonth,
      validateFiscalYearOptions(options),
      YEAR_MONTH,
    ),
  );
}
