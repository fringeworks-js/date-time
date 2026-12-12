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
 * `Date` がローカルでどの年度か
 * @param date `Date`
 * @param options 年度の定義と締め日
 * @returns 年度
 * @throws {RangeError} 正しくない `Date` や、範囲を外れる場合
 */
export default function fromDate(
  date: Date,
  options: FiscalYearOptions & ClosingDayOptions = {},
): FiscalYear {
  const definition = validateFiscalYearOptions(options);
  return checkYearNumber(
    getFiscalYearOf(
      getMonthOfDate(date, false, options, FISCAL_YEAR),
      definition,
    ),
    FISCAL_YEAR,
  );
}
