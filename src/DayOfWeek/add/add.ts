import { assertDayOfWeek } from '../../_internal/_dayOfWeek';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import type { DayOfWeek } from '../types';
import type { DurationLike } from './types';

/**
 * 曜日に日数を加算する（負の数で減算する）
 *
 * 日曜の次は月曜に戻る。
 * @param dayOfWeek 曜日
 * @param duration 加算する値（`{ days: 1 }`）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の曜日
 * @throws {RangeError} 曜日が不正な場合や、整数でない値を渡した場合
 */
export default function add<D extends DurationLike>(
  dayOfWeek: DayOfWeek,
  duration: NoExtraKeys<D, DurationLike>,
): DayOfWeek {
  assertDayOfWeek(dayOfWeek);
  const days = toInteger(duration.days, 'days');
  return (((((dayOfWeek - 1 + days) % 7) + 7) % 7) + 1) as DayOfWeek;
}
