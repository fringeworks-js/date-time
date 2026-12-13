import { getPartialDatePrecision } from '../../_internal/_partialDate';
import type { PartialDate } from '../types';

/**
 * 精度が分からない日付の精度
 * @param partialDate 精度が分からない日付
 * @returns `'year'`・`'month'`・`'day'`
 */
export default function getPrecision(
  partialDate: PartialDate,
): 'year' | 'month' | 'day' {
  return getPartialDatePrecision(partialDate);
}
