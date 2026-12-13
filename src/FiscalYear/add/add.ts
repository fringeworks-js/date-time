import {
  FISCAL_YEAR,
  assertYearNumber,
  checkYearNumber,
} from '../../_internal/_fiscal';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import type { FiscalYear } from '../types';
import type { DurationLike } from './types';

/**
 * 年度に年を足す（負の数で引く）
 * @param fiscalYear 年度
 * @param duration 足す長さ（`{ years: 1 }`）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した年度
 * @throws {RangeError} 整数でない長さを渡した場合や、1〜9999 を外れる場合
 */
export default function add<D extends DurationLike>(
  fiscalYear: FiscalYear,
  duration: NoExtraKeys<D, DurationLike>,
): FiscalYear {
  assertYearNumber(fiscalYear, FISCAL_YEAR);
  return checkYearNumber(
    fiscalYear + toInteger(duration.years, 'years'),
    FISCAL_YEAR,
  );
}
