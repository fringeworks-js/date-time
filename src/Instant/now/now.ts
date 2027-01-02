import { fromEpochMillisecondsChecked } from '../../_internal/_instant';
import type { Instant } from '../types';

/**
 * 現在のタイムスタンプ
 * @returns 現在のタイムスタンプ（ミリ秒まで）
 */
export default function now(): Instant {
  return fromEpochMillisecondsChecked(Date.now());
}
