import { toBoundedSeconds } from '../../_internal/_dateTimeRange';
import type { Duration } from '../../Duration/types';
import type { DateTimeRange } from '../types';

/**
 * 範囲の長さ（ミリ秒）
 * 日時は壁時計の値なので、夏時間をまたいでも1日は24時間として数える
 * @param range 日時の範囲
 * @returns 長さ（ミリ秒）
 * @throws {RangeError} 開いた範囲の場合
 */
export default function getDuration(range: DateTimeRange): Duration {
  const [start, end] = toBoundedSeconds(range);
  return (end - start) * 1000;
}
