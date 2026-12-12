import { toFiscalQuarterParts } from '../../_internal/_fiscalQuarter';
import type { FiscalYear } from '../../FiscalYear/types';
import type { FiscalQuarter } from '../types';

/**
 * 四半期の年度
 * @param fiscalQuarter 四半期
 * @returns 年度
 */
export default function getFiscalYear(
  fiscalQuarter: FiscalQuarter,
): FiscalYear {
  return toFiscalQuarterParts(fiscalQuarter).fiscalYear;
}
