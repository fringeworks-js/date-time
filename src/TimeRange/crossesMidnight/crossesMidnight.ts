import { DAY_SECONDS } from '../../_internal/_dateTime';
import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { TimeRange } from '../types';

/**
 * 範囲が日付をまたぐかどうか（24時を超えて続くか）
 *
 * 22:00〜02:00 と 09:00〜09:00（24時間）はまたぐ。09:00〜00:00 は24時ちょうどで終わるのでまたがない。
 * @param range 時刻の範囲
 * @returns 日付をまたげば `true`
 */
export default function crossesMidnight(range: TimeRange): boolean {
  return toExtendedSeconds(range)[1] > DAY_SECONDS;
}
