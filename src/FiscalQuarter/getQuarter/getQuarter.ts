import { toFiscalQuarterParts } from '../../_internal/_fiscalQuarter';
import type { Quarter } from '../../Quarter/types';
import type { FiscalQuarter } from '../types';

/**
 * 何番目の四半期か
 * @param fiscalQuarter 四半期
 * @returns 1〜4
 */
export default function getQuarter(fiscalQuarter: FiscalQuarter): Quarter {
  return toFiscalQuarterParts(fiscalQuarter).quarter as Quarter;
}
