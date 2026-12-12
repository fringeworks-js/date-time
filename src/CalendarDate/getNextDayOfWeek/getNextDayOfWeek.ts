import {
  fromDayNumberChecked,
  toDayNumberOf,
} from '../../_internal/_calendarDate';
import { getDayOfWeek } from '../../_internal/_civil';
import { normalizeDayOfWeek } from '../../_internal/_dayOfWeek';
import type { DayOfWeek } from '../../_internal/_types';
import type { InclusiveOptions } from '../../types';
import type { CalendarDate } from '../types';

/**
 * 日付の次のその曜日の日付（「次の月曜」）
 * 日付がその曜日のときは7日後を返す。`inclusive: true` なら日付そのものを返す
 * @param date 基準の日付
 * @param dayOfWeek 曜日（ISO 8601 の 1〜7。日曜は `0` も受け付ける）
 * @param options オプション
 * @returns 次のその曜日の日付
 * @throws {RangeError} 正しくない曜日を渡した場合や、9999年12月31日より後になる場合
 */
export default function getNextDayOfWeek(
  date: CalendarDate,
  dayOfWeek: DayOfWeek | 0,
  options: InclusiveOptions = {},
): CalendarDate {
  const target = normalizeDayOfWeek(dayOfWeek, 'dayOfWeek');
  const dayNumber = toDayNumberOf(date);
  const days = (target - getDayOfWeek(dayNumber) + 7) % 7;
  return fromDayNumberChecked(
    dayNumber + (days === 0 && !options.inclusive ? 7 : days),
  );
}
