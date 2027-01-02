import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import {
  getWeekOfChecked,
  toMondayDayNumber,
  toWeekParts,
} from '../../_internal/_week';
import type { Week } from '../types';
import type { DurationLike } from './types';

/**
 * 週に週数を加算する（負の数で減算する）
 *
 * 翌年の同じ週番号は、`Week.from({ weekYear: y + 1, week })` で作る。
 * @param week 週
 * @param duration 加算する値（`{ weeks: 1 }`）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の週
 * @throws {RangeError} 整数でない値を渡した場合や、週の年が 0001〜9999 に収まらない場合
 */
export default function add<D extends DurationLike>(
  week: Week,
  duration: NoExtraKeys<D, DurationLike>,
): Week {
  return getWeekOfChecked(
    toMondayDayNumber(toWeekParts(week)) +
      toInteger(duration.weeks, 'weeks') * 7,
  );
}
