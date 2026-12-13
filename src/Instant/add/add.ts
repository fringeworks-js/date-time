import {
  fromEpochMillisecondsChecked,
  toEpochMillisecondsOf,
} from '../../_internal/_instant';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import type { Instant } from '../types';
import type { DurationLike } from './types';

/**
 * 瞬間に経過時間を足す（負の数で引く）
 * 夏時間に左右されない（1時間足すと、どの場所でも1時間後の瞬間）
 * @param instant 瞬間
 * @param duration 足す長さ（`{ hours: 1 }` など）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した瞬間
 * @throws {RangeError} 整数でない長さを渡した場合や、0001〜9999 年を外れる場合
 */
export default function add<D extends DurationLike>(
  instant: Instant,
  duration: NoExtraKeys<D, DurationLike>,
): Instant {
  const milliseconds =
    toInteger(duration.hours, 'hours') * 3_600_000 +
    toInteger(duration.minutes, 'minutes') * 60_000 +
    toInteger(duration.seconds, 'seconds') * 1000 +
    toInteger(duration.milliseconds, 'milliseconds');
  return fromEpochMillisecondsChecked(
    toEpochMillisecondsOf(instant) + milliseconds,
  );
}
