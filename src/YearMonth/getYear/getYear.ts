import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 年月の年の数
 * @param yearMonth 年月
 * @returns 年
 */
export default function getYear(yearMonth: YearMonth): number {
  return toYearMonthParts(yearMonth).year;
}
