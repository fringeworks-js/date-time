import { fromExtendedSecondsChecked } from '../../_internal/_extendedTime';
import { toInteger } from '../../_internal/_integer';
import { toSecondOfDay } from '../../_internal/_time';
import type { NoExtraKeys } from '../../_internal/_types';
import type { ExtendedTime } from '../types';
import type { DurationLike } from './types';

/**
 * 24時を超える時刻に時・分・秒・ミリ秒を加算する（負の数で減算する）
 *
 * `Time.add` と異なり、0時に戻らない。00:00:00〜47:59:59 に収まらなければエラーになる。
 * ミリ秒も加算することができる（`Duration` は `{ milliseconds: d }` で渡す）。計算結果の1秒未満は切り捨てる。
 * @param extendedTime 24時を超える時刻
 * @param duration 加算する値（`{ hours: 2 }` など）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の時刻
 * @throws {RangeError} 整数でない値を渡した場合や、範囲に収まらない場合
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
