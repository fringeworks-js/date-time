import {
  fromFiscalQuarterParts,
  fromQuarterNumberChecked,
  toFiscalQuarterParts,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import type { FiscalQuarter } from '../types';
import type { DurationLike } from './types';

/**
 * 四半期に年・四半期を加算する（負の数で減算する）
 *
 * `'2026-Q4'` に1四半期を加算すると `'2027-Q1'`。
 * @param fiscalQuarter 四半期
 * @param duration 加算する値（`{ quarters: 1 }` など）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の四半期
 * @throws {RangeError} 整数でない値を渡した場合や、年度が 1〜9999 に収まらない場合
 */
export default function add<D extends DurationLike>(
  fiscalQuarter: FiscalQuarter,
  duration: NoExtraKeys<D, DurationLike>,
): FiscalQuarter {
  const quarters =
    toInteger(duration.years, 'years') * 4 +
    toInteger(duration.quarters, 'quarters');
  return fromFiscalQuarterParts(
    fromQuarterNumberChecked(
      toQuarterNumber(toFiscalQuarterParts(fiscalQuarter)) + quarters,
    ),
  );
}
