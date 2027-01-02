import { getPartialDatePrecision } from '../../_internal/_partialDate';
import type { PartialDate } from '../types';

/**
 * 値の精度（年まで・月まで・日まで）
 * @param partialDate 年や年月までしか分からない日付
 * @returns `'year'`・`'month'`・`'day'`
 */
export default function getPrecision(
  partialDate: PartialDate,
): 'year' | 'month' | 'day' {
  return getPartialDatePrecision(partialDate);
}
