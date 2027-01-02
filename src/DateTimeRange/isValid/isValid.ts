import { isDateTime } from '../../_internal/_dateTime';
import { isRangeOf } from '../../_internal/_range';
import type { DateTimeRange } from '../types';

/**
 * 値が `{ start, end }` の形で、どちらも日時か `null`、かつ `start <= end` かどうか
 *
 * 開始または終了がないことは `null` だけで表す（`DateTimeRange.from` は `undefined`・省略も受け付ける）。
 * @param value 判定する値
 * @returns 日時の範囲なら `true`
 */
export default function isValid(value: unknown): value is DateTimeRange {
  return isRangeOf(value, isDateTime, true);
}
