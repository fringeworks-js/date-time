import { isFiscalQuarter } from '../../_internal/_fiscalQuarter';
import type { FiscalQuarter } from '../types';

/**
 * 値が `'YYYY-Qn'` 形式の四半期かどうか
 * @param value 判定する値
 * @returns 四半期なら `true`（型を `FiscalQuarter` に絞り込む）
 */
export default function isValid(value: unknown): value is FiscalQuarter {
  return isFiscalQuarter(value);
}
