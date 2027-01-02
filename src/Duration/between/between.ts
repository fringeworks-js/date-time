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
 * 2つの日付・時刻・日時・タイムスタンプの差（ミリ秒。`end - start`）
 *
 * `end` が `start` より前なら負の数になる。
 * - 日付は、0時から0時までの長さ（`end` の日は含まない）。1日は24時間として数える
 * - 時刻は、日付をまたがない（23:00 から 01:00 は −22時間。日付をまたぐ長さは `TimeRange` で求める）
 * - 日時は、タイムゾーンを持たないので、夏時間の切り替えがある日も24時間として数える
 * - タイムスタンプは、実際の経過時間。夏時間の切り替えをまたぐと、時計の表示の差とは1時間ずれる。年・月に分けるときは、開始と終了を日時に変換してから差を求める
 * @param start 開始
 * @param end 終了（`start` と同じ種類）
 * @returns 時間の長さ（ミリ秒）
 * @throws {RangeError} 種類が異なる値を渡した場合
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
