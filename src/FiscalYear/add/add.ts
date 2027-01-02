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
 * 年度に年数を加算する（負の数で減算する）
 * @param fiscalYear 年度
 * @param duration 加算する値（`{ years: 1 }`）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の年度
 * @throws {RangeError} 整数でない値を渡した場合や、1〜9999 に収まらない場合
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
