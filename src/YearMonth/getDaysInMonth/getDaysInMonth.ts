import { getDaysInMonth as getDaysInMonthOf } from '../../_internal/_civil';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 年月の日数
 * @param yearMonth 年月
 * @returns 日数（28〜31）
 */
export default function getDaysInMonth(yearMonth: YearMonth): number {
  const { year, month } = toYearMonthParts(yearMonth);
  return getDaysInMonthOf(year, month);
}
