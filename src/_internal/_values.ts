import type { CalendarDate } from '../CalendarDate/types';
import type { DateTime } from '../DateTime/types';
import type { YearMonth } from '../YearMonth/types';
import type { DateParts } from './_civil';
import type { YearMonthParts } from './_yearMonth';
import { YEAR_MONTH_LENGTH } from './_yearMonth';

/**
 * `contains` が受け付ける値（細かさの違う、線形の値）
 */
export type LinearValue = CalendarDate | DateTime | YearMonth;

/**
 * 年月・日付・日時の値を読んだ結果
 * 年月は `day` を持たない
 */
export type LinearValueParts =
  | ({ precision: 'month' } & YearMonthParts)
  | ({ precision: 'day' } & DateParts);

/**
 * 年月・日付・日時の値を、文字列の形で見分けて読む（確かめた値を受け取る）
 * 日時は日付の部分を読む
 * @param value 年月・日付・日時
 */
export function readLinearValue(value: LinearValue): LinearValueParts {
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5, 7));
  if (value.length === YEAR_MONTH_LENGTH) {
    return { precision: 'month', year, month };
  }
  return { precision: 'day', year, month, day: Number(value.slice(8, 10)) };
}
