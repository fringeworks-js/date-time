import { isYearMonth } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 値が `'YYYY-MM'` 形式の、正しい年月かどうか
 *
 * 年は 0001〜9999 に限る。日付など、ほかの形式は `false` になる。
 * @param value 判定する値
 * @returns 年月なら `true`（型を `YearMonth` に絞り込む）
 */
export default function isValid(value: unknown): value is YearMonth {
  return isYearMonth(value);
}
