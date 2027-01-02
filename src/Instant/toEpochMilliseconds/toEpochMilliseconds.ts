import { toEpochMillisecondsOf } from '../../_internal/_instant';
import type { Instant } from '../types';

/**
 * タイムスタンプを、エポック（1970-01-01T00:00:00Z）からのミリ秒に変換する
 *
 * 2つのタイムスタンプの差（ミリ秒）は、この値の減算で求めることができる。
 * @param instant タイムスタンプ
 * @returns エポックからのミリ秒
 */
export default function toEpochMilliseconds(instant: Instant): number {
  return toEpochMillisecondsOf(instant);
}
