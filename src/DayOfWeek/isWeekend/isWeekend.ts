import {
  assertDayOfWeek,
  normalizeDayOfWeek,
} from '../../_internal/_dayOfWeek';
import { createInvalidOptionError } from '../../_internal/_errors';
import type { DayOfWeek } from '../types';
import type { IsWeekendOptions } from './types';

/**
 * 曜日が週末か
 * デフォルトは土日。地域による違いは `weekend` で渡す（`{ weekend: [5, 6] }`）
 * @param dayOfWeek 曜日
 * @param options 週末の曜日のオプション
 * @returns 週末なら `true`
 * @throws {RangeError} 正しくない曜日・`weekend` を渡した場合
 */
export default function isWeekend(
  dayOfWeek: DayOfWeek,
  options: IsWeekendOptions = {},
): boolean {
  assertDayOfWeek(dayOfWeek);
  const { weekend = [6, 7] } = options;
  if (!Array.isArray(weekend)) {
    throw createInvalidOptionError(
      'weekend',
      weekend,
      'an array of days of the week',
    );
  }
  const days = weekend.map((day) => normalizeDayOfWeek(day, 'weekend'));
  return days.includes(dayOfWeek);
}
