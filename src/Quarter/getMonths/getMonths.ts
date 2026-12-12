import {
  assertOrdinal,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import type { Month } from '../../_internal/_types';
import type { FiscalYearOptions } from '../../types';
import type { Quarter } from '../types';

/**
 * 四半期に入る月
 * 4月始まり（デフォルト）なら、第1四半期は `[4, 5, 6]`、第4四半期は `[1, 2, 3]`
 * @param quarter 何番目の四半期か（1〜4）
 * @param options 年度の定義（`startMonth` を使う）
 * @returns 3つの月
 * @throws {RangeError} 番号・年度の定義が正しくない場合
 */
export default function getMonths(
  quarter: Quarter,
  options: FiscalYearOptions = {},
): [Month, Month, Month] {
  assertOrdinal(quarter, 'quarter', 4);
  const { startMonth } = validateFiscalYearOptions(options);
  const first = startMonth - 1 + (quarter - 1) * 3;
  const toMonth = (offset: number) => (((first + offset) % 12) + 1) as Month;
  return [toMonth(0), toMonth(1), toMonth(2)];
}
