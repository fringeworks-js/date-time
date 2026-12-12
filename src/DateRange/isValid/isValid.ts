import { isCalendarDate } from '../../_internal/_calendarDate';
import { isRangeOf } from '../../_internal/_range';
import type { DateRange } from '../types';

/**
 * 値が `{ start, end }` の形で、どちらも日付か `null`、`start <= end` か
 * 開いた端は `null` だけを認める（`undefined`・省略は `false`。`DateRange.from` は受け付ける）
 * @param value 確かめる値
 * @returns 日付の範囲なら `true`
 */
export default function isValid(value: unknown): value is DateRange {
  return isRangeOf(value, isCalendarDate, true);
}
