import { validateFiscalYearOptions } from '../../_internal/_fiscal';
import { getMonthOfValue } from '../../_internal/_fiscalMonth';
import {
  getFiscalQuarterOf,
  toFiscalQuarterParts,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import type { LinearValue } from '../../_internal/_values';
import type { ClosingDayOptions, FiscalYearOptions } from '../../types';
import type { FiscalQuarter } from '../types';

/**
 * 日付・日時・年月が、その四半期に入っているか
 * 日時は日付の部分で判定する。`closingDay` を指定すると、日付・日時は何月分かで判定する
 * @param fiscalQuarter 四半期
 * @param value 日付・日時・年月
 * @param options 年度の定義と締め日
 * @returns 入っていれば `true`
 */
export default function contains(
  fiscalQuarter: FiscalQuarter,
  value: LinearValue,
  options: FiscalYearOptions & ClosingDayOptions = {},
): boolean {
  const definition = validateFiscalYearOptions(options);
  return (
    toQuarterNumber(
      getFiscalQuarterOf(getMonthOfValue(value, options), definition),
    ) === toQuarterNumber(toFiscalQuarterParts(fiscalQuarter))
  );
}
