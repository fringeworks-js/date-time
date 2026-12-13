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
 * 四半期に年・四半期を足す（負の数で引く）
 * `'2026-Q4'` に1つ足すと `'2027-Q1'`
 * @param fiscalQuarter 四半期
 * @param duration 足す長さ（`{ quarters: 1 }` など）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した四半期
 * @throws {RangeError} 整数でない長さを渡した場合や、年度が 1〜9999 を外れる場合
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
