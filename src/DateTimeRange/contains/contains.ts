import type { DateTime } from '../../DateTime/types';
import type { DateTimeRange } from '../types';

/**
 * 日時が範囲に入っているか（終わりは含まない）
 * 日付で調べたいときは、`overlaps(r, DateRange.toDateTimeRange(...))` のように意味を選んで書く
 * @param range 日時の範囲
 * @param dateTime 日時
 * @returns 入っていれば `true`（長さ0の範囲には何も入らない）
 */
export default function contains(
  range: DateTimeRange,
  dateTime: DateTime,
): boolean {
  return (
    (range.start === null || range.start <= dateTime) &&
    (range.end === null || dateTime < range.end)
  );
}
