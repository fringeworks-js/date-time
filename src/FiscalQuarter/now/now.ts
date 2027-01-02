import { getTodayParts } from '../../_internal/_dayBoundary';
import { validateFiscalYearOptions } from '../../_internal/_fiscal';
import {
  FISCAL_QUARTER,
  fromFiscalQuarterParts,
  fromQuarterNumberChecked,
  getFiscalQuarterOf,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import type { DayBoundaryOptions, FiscalYearOptions } from '../../types';
import type { FiscalQuarter } from '../types';

/**
 * 現在の四半期
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日を基準にする。
 * @param options 年度の定義・タイムゾーン・日付が変わる時刻のオプション
 * @returns 現在の四半期
 */
export default function now(
  options: FiscalYearOptions & DayBoundaryOptions = {},
): FiscalQuarter {
  const definition = validateFiscalYearOptions(options);
  return fromFiscalQuarterParts(
    fromQuarterNumberChecked(
      toQuarterNumber(
        getFiscalQuarterOf(getTodayParts(options, FISCAL_QUARTER), definition),
      ),
    ),
  );
}
