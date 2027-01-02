import { isRangeOf } from '../../_internal/_range';
import { isYearMonth } from '../../_internal/_yearMonth';
import type { YearMonthRange } from '../types';

/**
 * 値が `{ start, end }` の形で、どちらも年月か `null`、かつ `start <= end` かどうか
 *
 * 開始または終了がないことは `null` だけで表す（`YearMonthRange.from` は `undefined`・省略も受け付ける）。
 * @param value 判定する値
 * @returns 年月の範囲なら `true`
 */
export default function isValid(value: unknown): value is YearMonthRange {
  return isRangeOf(value, isYearMonth, true);
}
