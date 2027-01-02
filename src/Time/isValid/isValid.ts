import { isTime } from '../../_internal/_time';
import type { Time } from '../types';

/**
 * 値が `'HH:mm:ss'` 形式の、00:00:00〜23:59:59 の時刻かどうか
 *
 * 秒のない形式（`'20:30'`）は `false`（`Time.from` は受け付ける）。
 * @param value 判定する値
 * @returns 時刻なら `true`
 */
export default function isValid(value: unknown): value is Time {
  return isTime(value);
}
