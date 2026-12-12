import { isCalendarDate } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 値が日付の持つ形（`'YYYY-MM-DD'`）で、実在する日付か
 * 年は 0001〜9999 に限る。時刻付きの文字列など、ほかの形は `false` になる
 * @param value 確かめる値
 * @returns 日付なら `true`（型を `CalendarDate` に絞り込む）
 */
export default function isValid(value: unknown): value is CalendarDate {
  return isCalendarDate(value);
}
