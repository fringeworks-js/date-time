import { assertDayOfWeek } from '../../_internal/_dayOfWeek';
import type { DayOfWeek } from '../types';

/**
 * ある曜日から、次のある曜日まで何日か
 * 同じ曜日なら 0。金曜から月曜は 3
 * @param from 数え始める曜日
 * @param to 次に来る曜日
 * @returns 0〜6
 * @throws {RangeError} 正しくない曜日を渡した場合
 */
export default function getDaysUntil(from: DayOfWeek, to: DayOfWeek): number {
  assertDayOfWeek(from, 'from');
  assertDayOfWeek(to, 'to');
  return (to - from + 7) % 7;
}
