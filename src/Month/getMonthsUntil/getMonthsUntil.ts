import { assertMonth } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * ある月から、次のある月まで何か月か
 * 同じ月なら 0。11月から2月は 3
 * @param from 数え始める月
 * @param to 次に来る月
 * @returns 0〜11
 * @throws {RangeError} 正しくない月を渡した場合
 */
export default function getMonthsUntil(from: Month, to: Month): number {
  assertMonth(from, 'from');
  assertMonth(to, 'to');
  return (to - from + 12) % 12;
}
