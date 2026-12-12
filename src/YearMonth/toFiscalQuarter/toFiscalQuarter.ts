import { validateFiscalYearOptions } from '../../_internal/_fiscal';
import {
  fromFiscalQuarterParts,
  fromQuarterNumberChecked,
  getFiscalQuarterOf,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { FiscalQuarter } from '../../FiscalQuarter/types';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 年月がどの四半期か（`'2026-Q1'`）
 * `FiscalQuarter.fromYearMonth` と同じ
 * @param yearMonth 年月
 * @param options 年度の定義
 * @returns 四半期
 * @throws {RangeError} 年度が 1〜9999 を外れる場合
 */
export default function toFiscalQuarter(
  yearMonth: YearMonth,
  options: FiscalYearOptions = {},
): FiscalQuarter {
  return fromFiscalQuarterParts(
    fromQuarterNumberChecked(
      toQuarterNumber(
        getFiscalQuarterOf(
          toYearMonthParts(yearMonth),
          validateFiscalYearOptions(options),
        ),
      ),
    ),
  );
}
