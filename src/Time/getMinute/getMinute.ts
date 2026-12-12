import type { Time } from '../types';

/**
 * 時刻の分の数
 * @param time 時刻
 * @returns 0〜59
 */
export default function getMinute(time: Time): number {
  return Number(time.slice(3, 5));
}
