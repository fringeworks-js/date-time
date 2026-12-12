import { isFiscalQuarter } from '../../_internal/_fiscalQuarter';
import type { FiscalQuarter } from '../types';

/**
 * 値が四半期の持つ形（`'YYYY-Qn'`）か
 * @param value 確かめる値
 * @returns 四半期なら `true`（型を `FiscalQuarter` に絞り込む）
 */
export default function isValid(value: unknown): value is FiscalQuarter {
  return isFiscalQuarter(value);
}
