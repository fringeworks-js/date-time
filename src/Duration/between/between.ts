import {
  isDateTime,
  toSecondNumber,
  toWallClock,
} from '../../_internal/_dateTime';
import { DURATION } from '../../_internal/_duration';
import { createInvalidValueError } from '../../_internal/_errors';
import { isInstant, toEpochMillisecondsOf } from '../../_internal/_instant';
import { isTime, toSecondOfDay } from '../../_internal/_time';
import type { DateTime } from '../../DateTime/types';
import type { Instant } from '../../Instant/types';
import type { Time } from '../../Time/types';
import type { Duration } from '../types';

/**
 * 2つの時刻・日時・瞬間の差を、長さ（秒）で求める（`end - start`）
 * `end` が `start` より前なら負の数になる。
 * - 時刻は日をまたがない（23:00 から 01:00 は −22時間。日をまたぐ長さは `TimeRange` で求める）
 * - 日時は壁時計の値なので、夏時間をまたいでも1日は24時間として数える
 * - 瞬間は実際の経過時間で、ミリ秒の差は 0 の方へ秒に切り捨てる
 * @param start 始まり
 * @param end 終わり（`start` と同じ種類）
 * @returns 長さ（秒）
 * @throws {RangeError} 種類の違う値を渡した場合
 */
function between(start: Time, end: Time): Duration;
function between(start: DateTime, end: DateTime): Duration;
function between(start: Instant, end: Instant): Duration;
function between(
  start: Time | DateTime | Instant,
  end: Time | DateTime | Instant,
): Duration {
  if (isTime(start) && isTime(end)) {
    return toSecondOfDay(end) - toSecondOfDay(start);
  }
  if (isDateTime(start) && isDateTime(end)) {
    return (
      toSecondNumber(toWallClock(end)) - toSecondNumber(toWallClock(start))
    );
  }
  if (isInstant(start) && isInstant(end)) {
    const seconds = Math.trunc(
      (toEpochMillisecondsOf(end) - toEpochMillisecondsOf(start)) / 1000,
    );
    return seconds === 0 ? 0 : seconds;
  }
  throw createInvalidValueError(
    DURATION,
    { start, end },
    'two Times, two DateTimes or two Instants',
  );
}

export default between;
