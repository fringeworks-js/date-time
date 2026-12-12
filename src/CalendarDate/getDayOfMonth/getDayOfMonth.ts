import { toParts } from '../../_internal/_calendarDate';
import type { CalendarDate } from '../types';

/**
 * 日付の日の数
 * 曜日を返す `Date#getDay()` と取り違えないよう、`getDayOfMonth` という名前にしている
 * @param date 日付
 * @returns 日（1〜31）
 */
export default function getDayOfMonth(date: CalendarDate): number {
  return toParts(date).day;
}
