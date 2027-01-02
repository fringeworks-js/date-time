import type { DateTime } from '../../DateTime/types';
import type { IncludeEndOptions } from '../../types';
import type { DateTimeRange } from '../types';

/**
 * 日時が範囲に含まれるかどうか（終了は含まない）
 *
 * 「6:00 まで出願できる」のように、終了日時ちょうども含めるときは `includeEnd: true` を指定する。
 * 日付が範囲と重なるかを調べるときは、`overlaps(r, DateRange.toDateTimeRange(...))` を使う。
 * @param range 日時の範囲
 * @param dateTime 日時
 * @param options 終了を含めるかどうか
 * @returns 含まれていれば `true`（長さ0の範囲には、何も含まれない。`includeEnd` を指定すると、その日時だけが含まれる）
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
