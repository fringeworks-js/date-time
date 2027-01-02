import { CALENDAR_DATE, fromParts } from '../../_internal/_calendarDate';
import { getTodayParts } from '../../_internal/_dayBoundary';
import type { DayBoundaryOptions } from '../../types';
import type { CalendarDate } from '../types';

/**
 * 今日の日付
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの日付になる。
 * `dayStartHour` を指定すると、その時刻より前は前日として扱う。
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @returns 今日の日付
 */
export default function now(options: DayBoundaryOptions = {}): CalendarDate {
  return fromParts(getTodayParts(options, CALENDAR_DATE));
}
