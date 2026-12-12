import { createUtcDate } from '../../_internal/_date';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 年月の1日の0時の、UTC の `Date` にする
 * @param yearMonth 年月
 * @returns 1日の UTC の0時の `Date`
 */
export default function toUtcDate(yearMonth: YearMonth): Date {
  return createUtcDate({ ...toYearMonthParts(yearMonth), day: 1 });
}
