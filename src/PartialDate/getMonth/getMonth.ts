import { getPartialDatePrecision } from '../../_internal/_partialDate';
import type { Month } from '../../Month/types';
import type { PartialDate } from '../types';

/**
 * 値から月を取得する
 * @param partialDate 年や年月までしか分からない日付
 * @returns 月（1〜12）。分からなければ `undefined`
 */
export default function getMonth(partialDate: PartialDate): Month | undefined {
  return getPartialDatePrecision(partialDate) === 'year'
    ? undefined
    : (Number(partialDate.slice(5, 7)) as Month);
}
