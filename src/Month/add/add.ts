import { toInteger } from '../../_internal/_integer';
import { assertMonth } from '../../_internal/_month';
import type { NoExtraKeys } from '../../_internal/_types';
import type { Month } from '../types';
import type { DurationLike } from './types';

/**
 * 月に月を足す（負の数で引く）
 * 一周する（12月に1か月足すと1月）。年をまたいだことを知りたいときは `YearMonth.add` を使う
 * @param month 月
 * @param duration 足す長さ（`{ months: 1 }`）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した月
 * @throws {RangeError} 正しくない月や、整数でない長さを渡した場合
 */
export default function add<D extends DurationLike>(
  month: Month,
  duration: NoExtraKeys<D, DurationLike>,
): Month {
  assertMonth(month);
  const months = toInteger(duration.months, 'months');
  return (((((month - 1 + months) % 12) + 12) % 12) + 1) as Month;
}
