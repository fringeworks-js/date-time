import { isRangeOf } from '../../_internal/_range';
import { isTime } from '../../_internal/_time';
import type { TimeRange } from '../types';

/**
 * 値が `{ start, end }` の形で、どちらも時刻か `null` か
 * 終わりが始まり以前でもよい（日をまたぐ）。開いた端は `null` だけを認める
 * @param value 確かめる値
 * @returns 時刻の範囲なら `true`
 */
export default function isValid(value: unknown): value is TimeRange {
  return isRangeOf(value, isTime, false);
}
