import { assertDayOfWeek } from '../../_internal/_dayOfWeek';
import { toInteger } from '../../_internal/_integer';
import type { DayOfWeek } from '../types';
import type { DurationLike } from './types';

/**
 * 曜日に日を足す（負の数で引く）
 * 一周する（日曜に1日足すと月曜）
 * @param dayOfWeek 曜日
 * @param duration 足す長さ（`{ days: 1 }`）
 * @returns 足した曜日
 * @throws {RangeError} 正しくない曜日や、整数でない長さを渡した場合
 */
export default function add(
  dayOfWeek: DayOfWeek,
  duration: DurationLike,
): DayOfWeek {
  assertDayOfWeek(dayOfWeek);
  const days = toInteger(duration.days, 'days');
  return (((((dayOfWeek - 1 + days) % 7) + 7) % 7) + 1) as DayOfWeek;
}
