import {
  FISCAL_YEAR,
  checkYearNumber,
  getFiscalYearOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { FiscalYear } from '../../FiscalYear/types';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 年月が何年度か
 * デフォルトは4月始まり・始まりの年で呼ぶ（`'2027-03'` は 2026年度）
 * @param yearMonth 年月
 * @param options 年度の定義
 * @returns 年度
 * @throws {RangeError} 年度の定義が正しくない場合や、年度が 1〜9999 を外れる場合
 */
export default function getFiscalYear(
  yearMonth: YearMonth,
  options: FiscalYearOptions = {},
): FiscalYear {
  return checkYearNumber(
    getFiscalYearOf(
      toYearMonthParts(yearMonth),
      validateFiscalYearOptions(options),
    ),
    FISCAL_YEAR,
  );
}
