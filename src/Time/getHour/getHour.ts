import type { Time } from '../types';

/**
 * 時刻から時を取得する
 * @param time 時刻
 * @returns 0〜23
 */
export default function getHour(time: Time): number {
  return Number(time.slice(0, 2));
}
