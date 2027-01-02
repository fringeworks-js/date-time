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
 * 年月が属する年度
 *
 * デフォルトは4月始まりで、開始の年で呼ぶ（`'2027-03'` は 2026年度）。
 * @param yearMonth 年月
 * @param options 年度の定義
 * @returns 年度
 * @throws {RangeError} 年度の定義が不正な場合や、年度が 1〜9999 に収まらない場合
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
