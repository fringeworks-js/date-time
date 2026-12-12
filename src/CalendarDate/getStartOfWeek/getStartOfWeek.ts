import {
  fromDayNumberChecked,
  toDayNumberOf,
} from '../../_internal/_calendarDate';
import { getDayOfWeek } from '../../_internal/_civil';
import { normalizeDayOfWeek } from '../../_internal/_dayOfWeek';
import type { WeekStartOptions } from '../../types';
import type { CalendarDate } from '../types';

/**
 * 日付の週の最初の日
 * 週の始まりはデフォルトで日曜。`weekStartsOn: 1` で月曜始まりになる
 * @param date 日付
 * @param options 週の始まりのオプション
 * @returns その週の最初の日
 * @throws {RangeError} 正しくない曜日を渡した場合や、0001年1月1日より前になる場合
 */
export default function getStartOfWeek(
  date: CalendarDate,
  options: WeekStartOptions = {},
): CalendarDate {
  const weekStartsOn = normalizeDayOfWeek(
    options.weekStartsOn ?? 7,
    'weekStartsOn',
  );
  const dayNumber = toDayNumberOf(date);
  const offset = (getDayOfWeek(dayNumber) - weekStartsOn + 7) % 7;
  return fromDayNumberChecked(dayNumber - offset);
}
