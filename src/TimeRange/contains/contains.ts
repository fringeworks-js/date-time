import { DAY_SECONDS } from '../../_internal/_dateTime';
import { TIME_LENGTH, toSecondOfDay } from '../../_internal/_time';
import { toSecondsWithin } from '../../_internal/_timeRange';
import type { DateTime } from '../../DateTime/types';
import type { Time } from '../../Time/types';
import type { IncludeEndOptions } from '../../types';
import type { TimeRange } from '../types';

/**
 * 時刻・日時（時刻の部分）が範囲に含まれるかどうか（終了は含まない）
 *
 * 日付をまたぐ範囲（22:00〜02:00）には、23:00 も 01:00 も含まれる。
 * 「17:00 まで受け付け」のように、終了時刻ちょうども含めるときは `includeEnd: true` を指定する。
 * @param range 時刻の範囲
 * @param value 時刻か日時
 * @param options 終了を含めるかどうか
 * @returns 含まれていれば `true`
 */
export default function contains(
  range: TimeRange,
  value: Time | DateTime,
  options: IncludeEndOptions = {},
): boolean {
  const [start, limit] = toSecondsWithin(range, options.includeEnd);
  // 日時は末尾の時刻の部分を使う
  const seconds = toSecondOfDay(value.slice(-TIME_LENGTH));
  return (
    (start <= seconds && seconds < limit) ||
    (start <= seconds + DAY_SECONDS && seconds + DAY_SECONDS < limit)
  );
}
