import { toFiscalQuarterParts } from '../../_internal/_fiscalQuarter';
import type { Quarter } from '../../Quarter/types';
import type { FiscalQuarter } from '../types';

/**
 * 四半期から番号を取得する
 * @param fiscalQuarter 四半期
 * @returns 1〜4
 */
export default function getQuarter(fiscalQuarter: FiscalQuarter): Quarter {
  return toFiscalQuarterParts(fiscalQuarter).quarter as Quarter;
}
