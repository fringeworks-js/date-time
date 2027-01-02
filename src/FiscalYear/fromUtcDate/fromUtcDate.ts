import {
  FISCAL_YEAR,
  checkYearNumber,
  getFiscalYearOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { getMonthOfDate } from '../../_internal/_fiscalMonth';
import type { ClosingDayOptions, FiscalYearOptions } from '../../types';
import type { FiscalYear } from '../types';

/**
 * `Date` が UTC で属する年度
 * @param date `Date`
 * @param options 年度の定義と締め日
 * @returns 年度
 * @throws {RangeError} 不正な `Date` の場合や、範囲に収まらない場合
 */
export default function fromUtcDate(
  date: Date,
  options: FiscalYearOptions & ClosingDayOptions = {},
): FiscalYear {
  const definition = validateFiscalYearOptions(options);
  return checkYearNumber(
    getFiscalYearOf(
      getMonthOfDate(date, true, options, FISCAL_YEAR),
      definition,
    ),
    FISCAL_YEAR,
  );
}
