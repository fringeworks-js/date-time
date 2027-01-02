import { isCalendarDate } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 値が `'YYYY-MM-DD'` 形式の、実在する日付かどうか
 *
 * 年は 0001〜9999 に限る。時刻付きの文字列など、ほかの形式は `false` になる。
 * @param value 判定する値
 * @returns 日付なら `true`（型を `CalendarDate` に絞り込む）
 */
export default function isValid(value: unknown): value is CalendarDate {
  return isCalendarDate(value);
}
