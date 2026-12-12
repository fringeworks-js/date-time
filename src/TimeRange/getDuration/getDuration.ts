import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { Duration } from '../../Duration/types';
import type { TimeRange } from '../types';

/**
 * 範囲の長さ（秒。22:00〜02:00 は4時間の 14400）
 * 始まりと終わりが同じなら24時間
 * @param range 時刻の範囲
 * @returns 長さ（秒）
 */
export default function getDuration(range: TimeRange): Duration {
  const [start, end] = toExtendedSeconds(range);
  return end - start;
}
