import { toSecondOfDay, wrapToTime } from '../../_internal/_time';
import type { Time } from '../../Time/types';
import type { ExtendedTime } from '../types';

/**
 * 24時間で折り返した時刻（`'25:30:00'` は `'01:30:00'`）
 *
 * 基準日からの日数は `ExtendedTime.getDayOffset` で取得する。
 * @param extendedTime 24時を超える時刻
 * @returns 時刻
 */
export default function toTime(extendedTime: ExtendedTime): Time {
  return wrapToTime(toSecondOfDay(extendedTime));
}
