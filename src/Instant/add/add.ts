import {
  fromEpochMillisecondsChecked,
  toEpochMillisecondsOf,
} from '../../_internal/_instant';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import type { Instant } from '../types';
import type { DurationLike } from './types';

/**
 * タイムスタンプに経過時間を加算する（負の数で減算する）
 *
 * 夏時間の影響を受けない（1時間加算すると、どのタイムゾーンでも1時間後になる）。
 * @param instant タイムスタンプ
 * @param duration 加算する値（`{ hours: 1 }` など）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後のタイムスタンプ
 * @throws {RangeError} 整数でない値を渡した場合や、0001〜9999 年に収まらない場合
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
