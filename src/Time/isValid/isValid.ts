import { isTime } from '../../_internal/_time';
import type { Time } from '../types';

/**
 * 値が持つ形（`'HH:mm:ss'`）の、00:00:00〜23:59:59 の時刻か
 * 秒の無い形（`'20:30'`）は `Time.from` は受け付けるが、ここでは `false`
 * @param value 確かめる値
 * @returns 時刻なら `true`
 */
export default function isValid(value: unknown): value is Time {
  return isTime(value);
}
