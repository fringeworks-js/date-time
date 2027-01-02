import { isRangeOf } from '../../_internal/_range';
import { isTime } from '../../_internal/_time';
import type { TimeRange } from '../types';

/**
 * 値が `{ start, end }` の形で、どちらも時刻か `null` かどうか
 *
 * 終了が開始以前でもよい（日付をまたぐ）。開始または終了がないことは `null` だけで表す。
 * @param value 判定する値
 * @returns 時刻の範囲なら `true`
 */
export default function isValid(value: unknown): value is TimeRange {
  return isRangeOf(value, isTime, false);
}
