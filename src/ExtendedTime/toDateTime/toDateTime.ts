import { toDayNumberOf } from '../../_internal/_calendarDate';
import {
  DAY_SECONDS,
  fromSecondNumberChecked,
} from '../../_internal/_dateTime';
import { toSecondOfDay } from '../../_internal/_time';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { ExtendedTime } from '../types';

/**
 * 基準日と組み合わせて、日時にする
 *
 * `'25:30:00'` と `'2026-12-03'` なら `'2026-12-04T01:30:00'`。
 * @param extendedTime 24時を超える時刻
 * @param date 基準の日付
 * @returns 日時
 * @throws {RangeError} 9999年12月31日より後になる場合
 */
export default function toDateTime(
  extendedTime: ExtendedTime,
  date: CalendarDate,
): DateTime {
  return fromSecondNumberChecked(
    toDayNumberOf(date) * DAY_SECONDS + toSecondOfDay(extendedTime),
  );
}
