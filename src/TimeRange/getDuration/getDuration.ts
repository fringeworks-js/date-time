import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { Duration } from '../../Duration/types';
import type { TimeRange } from '../types';

/**
 * 範囲の長さ（ミリ秒。22:00〜02:00 は4時間の 14400000）
 *
 * 開始と終了が同じなら24時間。
 * @param range 時刻の範囲
 * @returns 時間の長さ（ミリ秒）
 */
export default function getDuration(range: TimeRange): Duration {
  const [start, end] = toExtendedSeconds(range);
  return (end - start) * 1000;
}
