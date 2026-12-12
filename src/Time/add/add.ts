import { toInteger } from '../../_internal/_integer';
import { toSecondOfDay, wrapToTime } from '../../_internal/_time';
import type { Time } from '../types';
import type { DurationLike } from './types';

/**
 * 時刻に時・分・秒を足す（負の数で引く）
 * 日をまたいだら一周する（23:00 に2時間足すと 01:00。Temporal と同じ）。
 * 日をまたいだことを知りたいときは `DateTime.add` か `ExtendedTime.add` を使う
 * @param time 時刻
 * @param duration 足す長さ（`{ minutes: 30 }` など）
 * @returns 足した時刻
 * @throws {RangeError} 整数でない長さを渡した場合
 */
export default function add(time: Time, duration: DurationLike): Time {
  const seconds =
    toInteger(duration.hours, 'hours') * 3600 +
    toInteger(duration.minutes, 'minutes') * 60 +
    toInteger(duration.seconds, 'seconds');
  return wrapToTime(toSecondOfDay(time) + seconds);
}
