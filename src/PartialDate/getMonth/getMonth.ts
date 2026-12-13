import { getPartialDatePrecision } from '../../_internal/_partialDate';
import type { Month } from '../../Month/types';
import type { PartialDate } from '../types';

/**
 * 精度が分からない日付の月の数
 * @param partialDate 精度が分からない日付
 * @returns 月（1〜12）。年の精度なら `undefined`
 */
export default function getMonth(partialDate: PartialDate): Month | undefined {
  return getPartialDatePrecision(partialDate) === 'year'
    ? undefined
    : (Number(partialDate.slice(5, 7)) as Month);
}
