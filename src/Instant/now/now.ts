import { fromEpochMillisecondsChecked } from '../../_internal/_instant';
import type { Instant } from '../types';

/**
 * 今の瞬間
 * @returns 今の瞬間（ミリ秒まで）
 */
export default function now(): Instant {
  return fromEpochMillisecondsChecked(Date.now());
}
