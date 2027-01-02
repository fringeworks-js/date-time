import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { DateRange } from '../types';

/**
 * 日付・日時が範囲に含まれるかどうか（両端を含む）
 *
 * 日時は日付の部分で判定する（日付が変わる時刻を考慮するときは、`DateTime.toCalendarDate` で日付に変換してから渡す）。
 * @param range 日付の範囲
 * @param value 日付か日時
 * @returns 含まれていれば `true`
 */
export default function contains(
  range: DateRange,
  value: CalendarDate | DateTime,
): boolean {
  const date = value.slice(0, 10);
  return (
    (range.start === null || range.start <= date) &&
    (range.end === null || date <= range.end)
  );
}
