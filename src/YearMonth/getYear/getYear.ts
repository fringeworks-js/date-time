import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { Year } from '../../Year/types';
import type { YearMonth } from '../types';

/**
 * 年月の年の数
 * @param yearMonth 年月
 * @returns 年
 */
export default function getYear(yearMonth: YearMonth): Year {
  return toYearMonthParts(yearMonth).year;
}
