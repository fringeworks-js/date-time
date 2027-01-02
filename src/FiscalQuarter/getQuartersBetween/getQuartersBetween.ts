import {
  toFiscalQuarterParts,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import type { FiscalQuarter } from '../types';

/**
 * 2つの四半期の間の四半期数（`end - start`）
 *
 * `end` が `start` より前なら負の数になる。
 * @param start 開始の四半期
 * @param end 終了の四半期
 * @returns 四半期数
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
