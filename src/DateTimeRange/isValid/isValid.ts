import { isDateTime } from '../../_internal/_dateTime';
import { isRangeOf } from '../../_internal/_range';
import type { DateTimeRange } from '../types';

/**
 * 値が `{ start, end }` の形で、どちらも日時か `null`、`start <= end` か
 * 開いた端は `null` だけを認める（`DateTimeRange.from` は `undefined`・省略も受け付ける）
 * @param value 確かめる値
 * @returns 日時の範囲なら `true`
 */
export default function isValid(value: unknown): value is DateTimeRange {
  return isRangeOf(value, isDateTime, true);
}
