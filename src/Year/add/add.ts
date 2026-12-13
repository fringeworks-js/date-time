import { assertYearNumber, checkYearNumber } from '../../_internal/_fiscal';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';
import type { DurationLike } from './types';

/**
 * 年に年を足す（負の数で引く）
 * 数なので `year + 1` でも計算できるが、こちらは 1〜9999 年を外れたらエラーにする
 * @param year 年
 * @param duration 足す長さ（`{ years: 1 }`）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した年
 * @throws {RangeError} 整数でない長さを渡した場合や、1〜9999 年を外れる場合
 */
export default function add<D extends DurationLike>(
  year: Year,
  duration: NoExtraKeys<D, DurationLike>,
): Year {
  assertYearNumber(year, YEAR);
  return checkYearNumber(year + toInteger(duration.years, 'years'), YEAR);
}
