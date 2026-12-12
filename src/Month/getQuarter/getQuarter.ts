import {
  getFiscalMonthOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { assertMonth } from '../../_internal/_month';
import type { Quarter } from '../../Quarter/types';
import type { FiscalYearOptions } from '../../types';
import type { Month } from '../types';

/**
 * 月が年度の第何四半期か（`YearMonth.getQuarter` と同じ）
 * 4月始まり（デフォルト）なら、1月は 4。暦の四半期は `{ startMonth: 1 }` を渡す
 * @param month 月
 * @param options 年度の定義（`startMonth` を使う。デフォルトは `4`）
 * @returns 1〜4
 * @throws {RangeError} 正しくない月・年度の定義を渡した場合
 */
export default function getQuarter(
  month: Month,
  options: FiscalYearOptions = {},
): Quarter {
  assertMonth(month);
  return Math.ceil(
    getFiscalMonthOf(
      { year: 2000, month },
      validateFiscalYearOptions(options),
    ) / 3,
  ) as Quarter;
}
