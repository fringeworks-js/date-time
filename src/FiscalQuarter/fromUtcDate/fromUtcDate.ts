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
 * `Date` が UTC で属する四半期
 * @param date `Date`
 * @param options 年度の定義と締め日
 * @returns 四半期
 * @throws {RangeError} 不正な `Date` の場合や、範囲に収まらない場合
 */
export default function fromUtcDate(
  date: Date,
  options: FiscalYearOptions & ClosingDayOptions = {},
): FiscalQuarter {
  const definition = validateFiscalYearOptions(options);
  const month = getMonthOfDate(date, true, options, FISCAL_QUARTER);
  return fromFiscalQuarterParts(
    fromQuarterNumberChecked(
      toQuarterNumber(getFiscalQuarterOf(month, definition)),
    ),
  );
}
