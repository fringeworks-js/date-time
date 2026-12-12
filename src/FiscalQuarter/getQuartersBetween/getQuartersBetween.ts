import {
  toFiscalQuarterParts,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import type { FiscalQuarter } from '../types';

/**
 * 2つの四半期の差（`end - start`）
 * `end` が `start` より前なら負の数になる
 * @param start 始まりの四半期
 * @param end 終わりの四半期
 * @returns 四半期の差
 */
export default function getQuartersBetween(
  start: FiscalQuarter,
  end: FiscalQuarter,
): number {
  return (
    toQuarterNumber(toFiscalQuarterParts(end)) -
    toQuarterNumber(toFiscalQuarterParts(start))
  );
}
