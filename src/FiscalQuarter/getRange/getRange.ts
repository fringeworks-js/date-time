import { validateClosingDay } from '../../_internal/_closingDay';
import { validateFiscalYearOptions } from '../../_internal/_fiscal';
import {
  getFiscalDateRange,
  toFiscalQuarterParts,
} from '../../_internal/_fiscalQuarter';
import type { Bounded as BoundedDateRange } from '../../DateRange/types';
import type { ClosingDayOptions, FiscalYearOptions } from '../../types';
import type { FiscalQuarter } from '../types';

/**
 * 四半期の日付の範囲（両端を含む）
 *
 * 4月始まりの `'2026-Q1'` は `{ start: '2026-04-01', end: '2026-06-30' }`。
 * `closingDay` を指定すると、締め日を基準にした期間になる。
 * @param fiscalQuarter 四半期
 * @param options 年度の定義と締め日
 * @returns `{ start, end }`（両端を含む）
 * @throws {RangeError} 範囲が 0001〜9999 年に収まらない場合
 */
export default function getRange(
  fiscalQuarter: FiscalQuarter,
  options: FiscalYearOptions & ClosingDayOptions = {},
): BoundedDateRange {
  const { fiscalYear, quarter } = toFiscalQuarterParts(fiscalQuarter);
  return getFiscalDateRange(
    fiscalYear,
    (quarter - 1) * 3,
    3,
    validateFiscalYearOptions(options),
    validateClosingDay(options),
  );
}
