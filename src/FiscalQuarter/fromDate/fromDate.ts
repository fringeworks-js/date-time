import { validateFiscalYearOptions } from '../../_internal/_fiscal';
import { getMonthOfDate } from '../../_internal/_fiscalMonth';
import {
  FISCAL_QUARTER,
  fromFiscalQuarterParts,
  fromQuarterNumberChecked,
  getFiscalQuarterOf,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import type { ClosingDayOptions, FiscalYearOptions } from '../../types';
import type { FiscalQuarter } from '../types';

/**
 * `Date` がローカルでどの四半期か
 * @param date `Date`
 * @param options 年度の定義と締め日
 * @returns 四半期
 * @throws {RangeError} 正しくない `Date` や、範囲を外れる場合
 */
export default function fromDate(
  date: Date,
  options: FiscalYearOptions & ClosingDayOptions = {},
): FiscalQuarter {
  const definition = validateFiscalYearOptions(options);
  const month = getMonthOfDate(date, false, options, FISCAL_QUARTER);
  return fromFiscalQuarterParts(
    fromQuarterNumberChecked(
      toQuarterNumber(getFiscalQuarterOf(month, definition)),
    ),
  );
}
