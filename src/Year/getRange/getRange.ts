import { fromParts } from '../../_internal/_calendarDate';
import { assertYearNumber } from '../../_internal/_fiscal';
import { YEAR } from '../../_internal/_year';
import type { Bounded as BoundedDateRange } from '../../DateRange/types';
import type { Year } from '../types';

/**
 * 年の日付の範囲（1月1日〜12月31日。両端を含む）
 * @param year 年
 * @returns `{ start, end }`（両端を含む）
 * @throws {RangeError} 1〜9999 の整数でない場合
 */
export default function getRange(year: Year): BoundedDateRange {
  assertYearNumber(year, YEAR);
  return {
    start: fromParts({ year, month: 1, day: 1 }),
    end: fromParts({ year, month: 12, day: 31 }),
  };
}
