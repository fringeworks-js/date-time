import type { DateTime } from '../../DateTime/types';
import type { IncludeEndOptions } from '../../types';
import type { DateTimeRange } from '../types';

/**
 * 日時が範囲に入っているか（終わりは含まない）
 * 「6:00 まで出願できる」のように、終わりちょうども入れるときは `includeEnd: true` を渡す。
 * 日付で調べたいときは、`overlaps(r, DateRange.toDateTimeRange(...))` のように意味を選んで書く
 * @param range 日時の範囲
 * @param dateTime 日時
 * @param options 終わりを含めるか
 * @returns 入っていれば `true`（長さ0の範囲には何も入らない。`includeEnd` なら、その1点だけが入る）
 */
export default function contains(
  range: DateTimeRange,
  dateTime: DateTime,
  options: IncludeEndOptions = {},
): boolean {
  return (
    (range.start === null || range.start <= dateTime) &&
    (range.end === null ||
      dateTime < range.end ||
      (options.includeEnd === true && dateTime === range.end))
  );
}
