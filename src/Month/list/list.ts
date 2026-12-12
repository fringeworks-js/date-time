import { validateMonthStart } from '../../_internal/_month';
import type { MonthStartOptions } from '../../types';
import type { Month } from '../types';

/**
 * 12の月を、年の始まりの月から順に並べる
 * デフォルトは1月始まり。年度順の選択肢には `{ startMonth: 4 }` を渡す（`[4, 5, …, 12, 1, 2, 3]`）
 * @param options 年の始まりの月のオプション
 * @returns 12の月
 * @throws {RangeError} 正しくない `startMonth` を渡した場合
 */
export default function list(options: MonthStartOptions = {}): Month[] {
  const startMonth = validateMonthStart(options);
  return Array.from(
    { length: 12 },
    (_, index) => (((startMonth - 1 + index) % 12) + 1) as Month,
  );
}
