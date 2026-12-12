import { assertMonth } from '../../_internal/_month';
import { getMaxDayOfMonth as getMaxDayOfMonthOf } from '../../_internal/_monthDay';
import type { Month } from '../types';

/**
 * 月の最大の日数（2月は 29）
 * 誕生日の入力のように、年が無いまま日の選択肢の上限を決めるときに使う。
 * その年の実際の日数は `YearMonth.getDaysInMonth` を使う
 * @param month 月
 * @returns 29〜31
 * @throws {RangeError} 正しくない月を渡した場合
 */
export default function getMaxDayOfMonth(month: Month): number {
  assertMonth(month);
  return getMaxDayOfMonthOf(month);
}
