import { toEpochMillisecondsOf } from '../../_internal/_instant';
import type { Instant } from '../types';

/**
 * 瞬間を、エポック（1970-01-01T00:00:00Z）からのミリ秒にする
 * ミリ秒の差は、この値の引き算で求める
 * @param instant 瞬間
 * @returns エポックからのミリ秒
 */
export default function toEpochMilliseconds(instant: Instant): number {
  return toEpochMillisecondsOf(instant);
}
