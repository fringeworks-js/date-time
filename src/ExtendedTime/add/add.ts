import { fromExtendedSecondsChecked } from '../../_internal/_extendedTime';
import { toInteger } from '../../_internal/_integer';
import { toSecondOfDay } from '../../_internal/_time';
import type { NoExtraKeys } from '../../_internal/_types';
import type { ExtendedTime } from '../types';
import type { DurationLike } from './types';

/**
 * 24時を超える時刻に時・分・秒を足す（負の数で引く）
 * 時刻（`Time.add`）と違って一周せず、00:00:00〜47:59:59 を外れたらエラーにする
 * @param extendedTime 24時を超える時刻
 * ミリ秒も足せる（`Duration` は `{ milliseconds: d }` で渡す）。足した結果の1秒に満たない分は切り捨てる
 * @param duration 足す長さ（`{ hours: 2 }` など）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した時刻
 * @throws {RangeError} 整数でない長さを渡した場合や、範囲を外れる場合
 */
export default function add<D extends DurationLike>(
  extendedTime: ExtendedTime,
  duration: NoExtraKeys<D, DurationLike>,
): ExtendedTime {
  const seconds =
    toInteger(duration.hours, 'hours') * 3600 +
    toInteger(duration.minutes, 'minutes') * 60 +
    toInteger(duration.seconds, 'seconds') +
    // 値は秒までなので、足した結果の1秒に満たない分を切り捨てる
    Math.floor(toInteger(duration.milliseconds, 'milliseconds') / 1000);
  return fromExtendedSecondsChecked(toSecondOfDay(extendedTime) + seconds);
}
