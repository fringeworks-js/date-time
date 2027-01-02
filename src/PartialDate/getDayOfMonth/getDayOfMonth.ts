import { getPartialDatePrecision } from '../../_internal/_partialDate';
import type { PartialDate } from '../types';

/**
 * 値から日を取得する
 * @param partialDate 年や年月までしか分からない日付
 * @returns 1〜31。分からなければ `undefined`
 */
export default function getDayOfMonth(
  partialDate: PartialDate,
): number | undefined {
  return getPartialDatePrecision(partialDate) === 'day'
    ? Number(partialDate.slice(8, 10))
    : undefined;
}
