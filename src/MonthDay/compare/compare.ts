import { validateMonthStart } from '../../_internal/_month';
import { toMonthDayParts } from '../../_internal/_monthDay';
import type { MonthStartOptions } from '../../types';
import type { MonthDay } from '../types';

/**
 * 2つの月日を、年の最初の月から数えて比較する
 *
 * デフォルトは1月始まり（文字列の順と同じ）。`{ startMonth: 4 }` なら4月1日が最初、3月31日が最後になる。
 * `Array#sort` の比較関数としてそのまま渡すことができる（`days.sort(MonthDay.compare)`）。
 * @param a 月日
 * @param b 月日
 * @param options 年の最初の月のオプション
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(
  a: MonthDay,
  b: MonthDay,
  options: MonthStartOptions = {},
): -1 | 0 | 1 {
  const startMonth = validateMonthStart(options);
  const key = (monthDay: MonthDay) => {
    const { month, day } = toMonthDayParts(monthDay);
    return ((month - startMonth + 12) % 12) * 100 + day;
  };
  return Math.sign(key(a) - key(b)) as -1 | 0 | 1;
}
