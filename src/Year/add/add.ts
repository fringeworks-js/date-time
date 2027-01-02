import { assertYearNumber, checkYearNumber } from '../../_internal/_fiscal';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';
import type { DurationLike } from './types';

/**
 * 年に年数を加算する（負の数で減算する）
 *
 * `year + 1` でも計算できるが、この関数は 1〜9999 年に収まらなければエラーにする。
 * @param year 年
 * @param duration 加算する値（`{ years: 1 }`）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の年
 * @throws {RangeError} 整数でない値を渡した場合や、1〜9999 年に収まらない場合
 */
export default function add<D extends DurationLike>(
  year: Year,
  duration: NoExtraKeys<D, DurationLike>,
): Year {
  assertYearNumber(year, YEAR);
  return checkYearNumber(year + toInteger(duration.years, 'years'), YEAR);
}
