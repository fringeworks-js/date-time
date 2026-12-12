import { toSecondOfDay, wrapToTime } from '../../_internal/_time';
import type { Time } from '../../Time/types';
import type { ExtendedTime } from '../types';

/**
 * 24時間で折り返した時刻（`'25:30:00'` は `'01:30:00'`）
 * 何日後かは `ExtendedTime.getDayOffset` で取る
 * @param extendedTime 24時を超える時刻
 * @returns 時刻
 */
export default function toTime(extendedTime: ExtendedTime): Time {
  return wrapToTime(toSecondOfDay(extendedTime));
}
