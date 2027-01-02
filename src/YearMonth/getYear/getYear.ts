import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { Year } from '../../Year/types';
import type { YearMonth } from '../types';

/**
 * 年月から年を取得する
 * @param yearMonth 年月
 * @returns 年
 */
export default function getYear(yearMonth: YearMonth): Year {
  return toYearMonthParts(yearMonth).year;
}
