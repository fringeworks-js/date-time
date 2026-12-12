import { CALENDAR_DATE, fromParts } from '../../_internal/_calendarDate';
import { getTodayParts } from '../../_internal/_dayBoundary';
import type { DayBoundaryOptions } from '../../types';
import type { CalendarDate } from '../types';

/**
 * 今日の日付
 * `timeZone` を省くと、実行している環境のローカルの日付になる。
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日として扱う
 * @param options 場所と1日の区切りのオプション
 * @returns 今日の日付
 */
export default function now(options: DayBoundaryOptions = {}): CalendarDate {
  return fromParts(getTodayParts(options, CALENDAR_DATE));
}
