import {
  fromDayNumberChecked,
  toDayNumberOf,
} from '../../_internal/_calendarDate';
import { getDayOfWeek } from '../../_internal/_civil';
import { validateWeekStart } from '../../_internal/_dayOfWeek';
import type { WeekStartOptions } from '../../types';
import type { CalendarDate } from '../types';

/**
 * 日付が属する週の最初の日
 *
 * 週の最初の曜日は、デフォルトで日曜。`weekStartsOn: 1` を指定すると月曜になる。
 * @param date 日付
 * @param options 週の最初の曜日のオプション
 * @returns その週の最初の日
 * @throws {RangeError} 曜日が不正な場合や、0001年1月1日より前になる場合
 */
export default function getStartOfWeek(
  date: CalendarDate,
  options: WeekStartOptions = {},
): CalendarDate {
  const weekStartsOn = validateWeekStart(options);
  const dayNumber = toDayNumberOf(date);
  const offset = (getDayOfWeek(dayNumber) - weekStartsOn + 7) % 7;
  return fromDayNumberChecked(dayNumber - offset);
}
