import { assertMonth, validateMonthStart } from '../../_internal/_month';
import type { MonthStartOptions } from '../../types';
import type { Month } from '../types';

/**
 * 2つの月の前後を、年の始まりの月から数えて比べる
 * デフォルトは1月始まり（数の順）。`{ startMonth: 4 }` なら4月が最初、3月が最後になる。
 * `Array#sort` の比較の関数として渡すときは、`(a, b) => Month.compare(a, b, { startMonth: 4 })` と書く
 * @param a 月
 * @param b 月
 * @param options 年の始まりの月のオプション
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 * @throws {RangeError} 正しくない月を渡した場合
 */
export default function compare(
  a: Month,
  b: Month,
  options: MonthStartOptions = {},
): -1 | 0 | 1 {
  assertMonth(a, 'a');
  assertMonth(b, 'b');
  const startMonth = validateMonthStart(options);
  const key = (month: number) => (month - startMonth + 12) % 12;
  return Math.sign(key(a) - key(b)) as -1 | 0 | 1;
}
