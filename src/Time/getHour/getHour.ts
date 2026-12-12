import type { Time } from '../types';

/**
 * 時刻の時の数
 * @param time 時刻
 * @returns 0〜23
 */
export default function getHour(time: Time): number {
  return Number(time.slice(0, 2));
}
