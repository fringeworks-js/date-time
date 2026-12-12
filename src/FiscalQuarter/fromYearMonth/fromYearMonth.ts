import { validateFiscalYearOptions } from '../../_internal/_fiscal';
import {
  fromFiscalQuarterParts,
  fromQuarterNumberChecked,
  getFiscalQuarterOf,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../../YearMonth/types';
import type { FiscalQuarter } from '../types';

/**
 * 年月がどの四半期か
 * `YearMonth.toFiscalQuarter` と同じ
 * @param yearMonth 年月
 * @param options 年度の定義
 * @returns 四半期
 * @throws {RangeError} 年度が 1〜9999 を外れる場合
 */
export default function fromYearMonth(
  yearMonth: YearMonth,
  options: FiscalYearOptions = {},
): FiscalQuarter {
  const definition = validateFiscalYearOptions(options);
  return fromFiscalQuarterParts(
    fromQuarterNumberChecked(
      toQuarterNumber(
        getFiscalQuarterOf(toYearMonthParts(yearMonth), definition),
      ),
    ),
  );
}
