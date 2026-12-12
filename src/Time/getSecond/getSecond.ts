import type { Time } from '../types';

/**
 * 時刻の秒の数
 * @param time 時刻
 * @returns 0〜59
 */
export default function getSecond(time: Time): number {
  return Number(time.slice(6, 8));
}
