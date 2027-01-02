import { assertMonth } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * ある月から、次に指定した月になるまでの月数
 *
 * 同じ月なら 0。11月から2月までは 3。
 * @param from 起点の月
 * @param to 次に来る月
 * @returns 0〜11
 * @throws {RangeError} 月が不正な場合
 */
export default function getMonthsUntil(from: Month, to: Month): number {
  assertMonth(from, 'from');
  assertMonth(to, 'to');
  return (to - from + 12) % 12;
}
