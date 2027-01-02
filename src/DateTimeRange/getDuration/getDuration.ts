import { toBoundedSeconds } from '../../_internal/_dateTimeRange';
import type { Duration } from '../../Duration/types';
import type { DateTimeRange } from '../types';

/**
 * 範囲の長さ（ミリ秒）
 *
 * 日時はタイムゾーンを持たないので、夏時間の切り替えがある日も24時間として数える。
 * @param range 日時の範囲
 * @returns 時間の長さ（ミリ秒）
 * @throws {RangeError} 開始または終了のない範囲の場合
 */
export default function getDuration(range: DateTimeRange): Duration {
  const [start, end] = toBoundedSeconds(range);
  return (end - start) * 1000;
}
