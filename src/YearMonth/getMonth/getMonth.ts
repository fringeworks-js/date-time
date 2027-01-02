import type { Month } from '../../Month/types';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 年月から月を取得する
 *
 * `Date#getMonth()` と異なり、1 から数える。
 * @param yearMonth 年月
 * @returns 月（1〜12）
 */
export default function getMonth(yearMonth: YearMonth): Month {
  return toYearMonthParts(yearMonth).month as Month;
}
