import {
  getFiscalMonthOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { Quarter } from '../../Quarter/types';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 年月が年度の第何四半期か
 *
 * 4月始まり（デフォルト）なら、`'2026-01'` は 4。暦の四半期は `{ startMonth: 1 }` を渡す。
 * @param yearMonth 年月
 * @param options 年度の定義（`startMonth` を使う）
 * @returns 1〜4
 */
export default function getQuarter(
  yearMonth: YearMonth,
  options: FiscalYearOptions = {},
): Quarter {
  return Math.ceil(
    getFiscalMonthOf(
      toYearMonthParts(yearMonth),
      validateFiscalYearOptions(options),
    ) / 3,
  ) as Quarter;
}
