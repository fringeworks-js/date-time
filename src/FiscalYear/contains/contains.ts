import {
  getFiscalYearOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { getMonthOfValue } from '../../_internal/_fiscalMonth';
import type { LinearValue } from '../../_internal/_values';
import type { ClosingDayOptions, FiscalYearOptions } from '../../types';
import type { FiscalYear } from '../types';

/**
 * 日付・日時・年月が年度に含まれるかどうか
 *
 * 日時は日付の部分で判定する。`closingDay` を指定すると、日付・日時は締め日を基準にした月で判定する。
 * @param fiscalYear 年度
 * @param value 日付・日時・年月
 * @param options 年度の定義と締め日
 * @returns 含まれていれば `true`
 */
export default function contains(
  fiscalYear: FiscalYear,
  value: LinearValue,
  options: FiscalYearOptions & ClosingDayOptions = {},
): boolean {
  const definition = validateFiscalYearOptions(options);
  return (
    getFiscalYearOf(getMonthOfValue(value, options), definition) === fiscalYear
  );
}
