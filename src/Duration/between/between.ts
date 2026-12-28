import { isCalendarDate, toDayNumberOf } from '../../_internal/_calendarDate';
import {
  isDateTime,
  toSecondNumber,
  toWallClock,
} from '../../_internal/_dateTime';
import { DURATION } from '../../_internal/_duration';
import { createInvalidValueError } from '../../_internal/_errors';
import { isInstant, toEpochMillisecondsOf } from '../../_internal/_instant';
import { isTime, toSecondOfDay } from '../../_internal/_time';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { Instant } from '../../Instant/types';
import type { Time } from '../../Time/types';
import type { Duration } from '../types';

/**
 * 2つの日付・時刻・日時・瞬間の差を、長さ（ミリ秒）で求める（`end - start`）
 * `end` が `start` より前なら負の数になる。
 * - 日付は0時から0時までの長さ（`end` の日は含まない）。1日は24時間として数える
 * - 時刻は日をまたがない（23:00 から 01:00 は −22時間。日をまたぐ長さは `TimeRange` で求める）
 * - 日時は壁時計の値なので、夏時間をまたいでも1日は24時間として数える
 * - 瞬間は実際の経過時間。夏時間をまたぐと、時計の上の長さと1時間ずれる。
 *   年・月に分けるときは、始まりと終わりを日時に変えてから差を求める
 * @param start 始まり
 * @param end 終わり（`start` と同じ種類）
 * @returns 長さ（ミリ秒）
 * @throws {RangeError} 種類の違う値を渡した場合
 */
function between(start: CalendarDate, end: CalendarDate): Duration;
function between(start: Time, end: Time): Duration;
function between(start: DateTime, end: DateTime): Duration;
function between(start: Instant, end: Instant): Duration;
function between(
  start: CalendarDate | Time | DateTime | Instant,
  end: CalendarDate | Time | DateTime | Instant,
): Duration {
  if (isCalendarDate(start) && isCalendarDate(end)) {
    return (toDayNumberOf(end) - toDayNumberOf(start)) * 86_400_000;
  }
  if (isTime(start) && isTime(end)) {
    return (toSecondOfDay(end) - toSecondOfDay(start)) * 1000;
  }
  if (isDateTime(start) && isDateTime(end)) {
    return (
      (toSecondNumber(toWallClock(end)) - toSecondNumber(toWallClock(start))) *
      1000
    );
  }
  if (isInstant(start) && isInstant(end)) {
    return toEpochMillisecondsOf(end) - toEpochMillisecondsOf(start);
  }
  throw createInvalidValueError(
    DURATION,
    { start, end },
    'two CalendarDates, two Times, two DateTimes or two Instants',
  );
}

export default between;
