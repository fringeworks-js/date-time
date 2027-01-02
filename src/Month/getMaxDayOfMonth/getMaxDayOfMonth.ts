import { assertMonth } from '../../_internal/_month';
import { getMaxDayOfMonth as getMaxDayOfMonthOf } from '../../_internal/_monthDay';
import type { Month } from '../types';

/**
 * 月の最大の日数（2月は 29）
 *
 * 誕生日の入力のように、年が決まっていないときの日の上限に使う。
 * 特定の年の日数は `YearMonth.getDaysInMonth` で取得する。
 * @param month 月
 * @returns 29〜31
 * @throws {RangeError} 月が不正な場合
 */
export default function getMaxDayOfMonth(month: Month): number {
  assertMonth(month);
  return getMaxDayOfMonthOf(month);
}
