import { DAY_SECONDS } from '../../_internal/_dateTime';
import { TIME_LENGTH, toSecondOfDay } from '../../_internal/_time';
import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { DateTime } from '../../DateTime/types';
import type { Time } from '../../Time/types';
import type { TimeRange } from '../types';

/**
 * 時刻・日時（時刻の部分）が範囲に入っているか（終わりは含まない）
 * 日をまたぐ範囲（22:00〜02:00）では、23:00 も 01:00 も入る
 * @param range 時刻の範囲
 * @param value 時刻か日時
 * @returns 入っていれば `true`
 */
export default function contains(
  range: TimeRange,
  value: Time | DateTime,
): boolean {
  const [start, end] = toExtendedSeconds(range);
  // 日時は末尾の時刻の部分を使う
  const seconds = toSecondOfDay(value.slice(-TIME_LENGTH));
  return (
    (start <= seconds && seconds < end) ||
    (start <= seconds + DAY_SECONDS && seconds + DAY_SECONDS < end)
  );
}
