import { toInteger } from '../../_internal/_integer';
import { toSecondOfDay, wrapToTime } from '../../_internal/_time';
import type { NoExtraKeys } from '../../_internal/_types';
import type { Time } from '../types';
import type { DurationLike } from './types';

/**
 * 時刻に時・分・秒・ミリ秒を加算する（負の数で減算する）
 *
 * 24時を超えると0時に戻る（23:00 に2時間加算すると 01:00。Temporal と同じ）。
 * 日付をまたいだかどうかが必要なときは、`DateTime.add` か `ExtendedTime.add` を使う。
 * ミリ秒も加算することができる（`Duration` は `{ milliseconds: d }` で渡す）。計算結果の1秒未満は切り捨てる。
 * @param time 時刻
 * @param duration 加算する値（`{ minutes: 30 }` など）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の時刻
 * @throws {RangeError} 整数でない値を渡した場合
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
