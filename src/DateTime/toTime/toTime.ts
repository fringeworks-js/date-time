import type { Time } from '../../Time/types';
import type { DateTime } from '../types';

/**
 * 日時の時刻の部分
 * @param dateTime 日時
 * @returns 時刻
 */
export default function toTime(dateTime: DateTime): Time {
  return dateTime.slice(11) as Time;
}
