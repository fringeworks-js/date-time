import { toInteger } from '../../_internal/_integer';
import { assertMonth } from '../../_internal/_month';
import type { NoExtraKeys } from '../../_internal/_types';
import type { Month } from '../types';
import type { DurationLike } from './types';

/**
 * 月に月数を加算する（負の数で減算する）
 *
 * 12月の次は1月に戻る。年も必要なときは `YearMonth.add` を使う。
 * @param month 月
 * @param duration 加算する値（`{ months: 1 }`）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の月
 * @throws {RangeError} 月が不正な場合や、整数でない値を渡した場合
 */
export default function add<D extends DurationLike>(
  month: Month,
  duration: NoExtraKeys<D, DurationLike>,
): Month {
  assertMonth(month);
  const months = toInteger(duration.months, 'months');
  return (((((month - 1 + months) % 12) + 12) % 12) + 1) as Month;
}
