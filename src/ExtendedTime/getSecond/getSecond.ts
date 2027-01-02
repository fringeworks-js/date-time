import type { ExtendedTime } from '../types';

/**
 * 24時を超える時刻から秒を取得する
 * @param extendedTime 24時を超える時刻
 * @returns 0〜59
 */
export default function getSecond(extendedTime: ExtendedTime): number {
  return Number(extendedTime.slice(6, 8));
}
