import { toParts } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 日付から日を取得する
 *
 * 曜日を返す `Date#getDay()` と紛らわしいため、`getDayOfMonth` とする。
 * @param date 日付
 * @returns 日（1〜31）
 */
export default function getDayOfMonth(date: CalendarDate): number {
  return toParts(date).day;
}
