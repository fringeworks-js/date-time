import { assertYearNumber, checkYearNumber } from '../../_internal/_fiscal';
import { toInteger } from '../../_internal/_integer';
import { YEAR } from '../../_internal/_year';
import type { Year } from '../types';
import type { DurationLike } from './types';

/**
 * 年に年を足す（負の数で引く）
 * 数なので `year + 1` でも計算できるが、こちらは 1〜9999 年を外れたらエラーにする
 * @param year 年
 * @param duration 足す長さ（`{ years: 1 }`）
 * @returns 足した年
 * @throws {RangeError} 整数でない長さを渡した場合や、1〜9999 年を外れる場合
 */
export default function add(year: Year, duration: DurationLike): Year {
  assertYearNumber(year, YEAR);
  return checkYearNumber(year + toInteger(duration.years, 'years'), YEAR);
}
