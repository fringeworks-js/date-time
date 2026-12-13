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
 * 週に週を足す（負の数で引く）
 * 1年後の同じ週番号が欲しいときは `Week.from({ weekYear: y + 1, week })` で作る
 * @param week 週
 * @param duration 足す長さ（`{ weeks: 1 }`）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した週
 * @throws {RangeError} 整数でない長さを渡した場合や、週の年が 0001〜9999 を外れる場合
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
