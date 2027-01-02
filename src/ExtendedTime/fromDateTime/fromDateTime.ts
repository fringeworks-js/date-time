import { toDayNumberOf } from '../../_internal/_calendarDate';
import {
  DAY_SECONDS,
  toSecondNumber,
  toWallClock,
} from '../../_internal/_dateTime';
import { createInvalidValueError } from '../../_internal/_errors';
import {
  EXTENDED_SECONDS,
  EXTENDED_TIME,
  fromExtendedSecondsChecked,
} from '../../_internal/_extendedTime';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { ExtendedTime } from '../types';

/**
 * 日時を、基準日の0時から数えた時刻に変換する
 *
 * `'2026-12-04T01:30:00'` と `'2026-12-03'` なら `'25:30:00'`。
 * @param dateTime 日時
 * @param date 基準の日付
 * @returns 24時を超える時刻
 * @throws {RangeError} 日時が基準日の0時〜翌日の23:59:59 に収まらない場合
 */
export default function fromDateTime(
  dateTime: DateTime,
  date: CalendarDate,
): ExtendedTime {
  const seconds =
    toSecondNumber(toWallClock(dateTime)) - toDayNumberOf(date) * DAY_SECONDS;
  if (seconds < 0 || seconds >= EXTENDED_SECONDS) {
    throw createInvalidValueError(
      EXTENDED_TIME,
      dateTime,
      `a date-time from ${date}T00:00:00 to the next day 23:59:59`,
    );
  }
  return fromExtendedSecondsChecked(seconds);
}
