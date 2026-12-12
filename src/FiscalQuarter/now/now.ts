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
 * 今の四半期
 * `timeZone` を省くと、実行している環境のローカルの今日で数える
 * @param options 年度の定義と、場所と1日の区切りのオプション
 * @returns 今の四半期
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
