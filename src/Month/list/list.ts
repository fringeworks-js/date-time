import { validateMonthStart } from '../../_internal/_month';
import type { MonthStartOptions } from '../../types';
import type { Month } from '../types';

/**
 * 12の月を、年の最初の月から順に並べる
 *
 * デフォルトは1月始まり。年度の順に並べるときは `{ startMonth: 4 }` を指定する（`[4, 5, …, 12, 1, 2, 3]`）。
 * @param options 年の最初の月のオプション
 * @returns 12の月
 * @throws {RangeError} `startMonth` が不正な場合
 */
export default function list(options: MonthStartOptions = {}): Month[] {
  const startMonth = validateMonthStart(options);
  return Array.from(
    { length: 12 },
    (_, index) => (((startMonth - 1 + index) % 12) + 1) as Month,
  );
}
