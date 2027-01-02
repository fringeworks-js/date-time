import { assertDayOfWeek } from '../../_internal/_dayOfWeek';
import type { DayOfWeek } from '../types';

/**
 * ある曜日から、次に指定した曜日になるまでの日数
 *
 * 同じ曜日なら 0。金曜から月曜までは 3。
 * @param from 起点の曜日
 * @param to 次に来る曜日
 * @returns 0〜6
 * @throws {RangeError} 曜日が不正な場合
 */
export default function getDaysUntil(from: DayOfWeek, to: DayOfWeek): number {
  assertDayOfWeek(from, 'from');
  assertDayOfWeek(to, 'to');
  return (to - from + 7) % 7;
}
