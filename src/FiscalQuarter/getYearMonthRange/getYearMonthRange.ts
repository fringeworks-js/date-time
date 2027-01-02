import { validateFiscalYearOptions } from '../../_internal/_fiscal';
import {
  getFiscalYearMonthRange,
  toFiscalQuarterParts,
} from '../../_internal/_fiscalQuarter';
import { YEAR_MONTH } from '../../_internal/_yearMonth';
import type { FiscalYearOptions } from '../../types';
import type { Bounded as BoundedYearMonthRange } from '../../YearMonthRange/types';
import type { FiscalQuarter } from '../types';

/**
 * 四半期の年月の範囲（両端を含む）
 *
 * 4月始まりの `'2026-Q1'` は `{ start: '2026-04', end: '2026-06' }`。
 * @param fiscalQuarter 四半期
 * @param options 年度の定義
 * @returns `{ start, end }`（両端を含む）
 * @throws {RangeError} 範囲が 0001〜9999 年に収まらない場合
 */
export default function getYearMonthRange(
  fiscalQuarter: FiscalQuarter,
  options: FiscalYearOptions = {},
): BoundedYearMonthRange {
  const { fiscalYear, quarter } = toFiscalQuarterParts(fiscalQuarter);
  return getFiscalYearMonthRange(
    fiscalYear,
    (quarter - 1) * 3,
    3,
    validateFiscalYearOptions(options),
    YEAR_MONTH,
  );
}
