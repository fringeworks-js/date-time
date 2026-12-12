import {
  FISCAL_YEAR,
  assertOrdinal,
  assertYearNumber,
} from '../../_internal/_fiscal';
import { fromFiscalQuarterParts } from '../../_internal/_fiscalQuarter';
import type { FiscalQuarter } from '../../FiscalQuarter/types';
import type { Quarter } from '../../Quarter/types';
import type { FiscalYear } from '../types';

/**
 * 年度の第何四半期かを、四半期にする（`'2026-Q1'`）
 * 年度の定義は要らない（四半期の値は年度と番号だけを持つ）
 * @param fiscalYear 年度
 * @param quarter 何番目の四半期か（1〜4）
 * @returns 四半期
 * @throws {RangeError} 年度・番号が正しくない場合
 */
export default function toFiscalQuarter(
  fiscalYear: FiscalYear,
  quarter: Quarter,
): FiscalQuarter {
  assertYearNumber(fiscalYear, FISCAL_YEAR);
  assertOrdinal(quarter, 'quarter', 4);
  return fromFiscalQuarterParts({ fiscalYear, quarter });
}
