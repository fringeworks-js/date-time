import type { Time } from '../types';

/**
 * 時刻から分を取得する
 * @param time 時刻
 * @returns 0〜59
 */
export default function getMinute(time: Time): number {
  return Number(time.slice(3, 5));
}
