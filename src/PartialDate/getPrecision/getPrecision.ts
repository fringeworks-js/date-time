import type { PartialDate } from '../types';

/**
 * 精度が分からない日付の精度
 * @param partialDate 精度が分からない日付
 * @returns `'year'`・`'month'`・`'day'`
 */
export default function getPrecision(
  partialDate: PartialDate,
): 'year' | 'month' | 'day' {
  if (partialDate.length === 4) {
    return 'year';
  }
  return partialDate.length === 7 ? 'month' : 'day';
}
