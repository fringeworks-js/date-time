import { toInteger } from '../../_internal/_integer';
import { toSecondOfDay, wrapToTime } from '../../_internal/_time';
import type { NoExtraKeys } from '../../_internal/_types';
import type { Time } from '../types';
import type { DurationLike } from './types';

/**
 * 時刻に時・分・秒を足す（負の数で引く）
 * 日をまたいだら一周する（23:00 に2時間足すと 01:00。Temporal と同じ）。
 * 日をまたいだことを知りたいときは `DateTime.add` か `ExtendedTime.add` を使う
 * @param time 時刻
 * ミリ秒も足せる（`Duration` は `{ milliseconds: d }` で渡す）。足した結果の1秒に満たない分は切り捨てる
 * @param duration 足す長さ（`{ minutes: 30 }` など）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した時刻
 * @throws {RangeError} 整数でない長さを渡した場合
 */
export default function add<D extends DurationLike>(
  time: Time,
  duration: NoExtraKeys<D, DurationLike>,
): Time {
  const seconds =
    toInteger(duration.hours, 'hours') * 3600 +
    toInteger(duration.minutes, 'minutes') * 60 +
    toInteger(duration.seconds, 'seconds') +
    // 値は秒までなので、足した結果の1秒に満たない分を切り捨てる
    Math.floor(toInteger(duration.milliseconds, 'milliseconds') / 1000);
  return wrapToTime(toSecondOfDay(time) + seconds);
}
