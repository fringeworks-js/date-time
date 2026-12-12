import { isYearMonth } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 値が年月の持つ形（`'YYYY-MM'`）で、正しい年月か
 * 年は 0001〜9999 に限る。日付など、ほかの形は `false` になる
 * @param value 確かめる値
 * @returns 年月なら `true`（型を `YearMonth` に絞り込む）
 */
export default function isValid(value: unknown): value is YearMonth {
  return isYearMonth(value);
}
