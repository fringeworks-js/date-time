import type { ExtendedTime } from '../types';

/**
 * 24時を超える時刻から時を取得する
 * @param extendedTime 24時を超える時刻
 * @returns 0〜47
 */
export default function getHour(extendedTime: ExtendedTime): number {
  return Number(extendedTime.slice(0, 2));
}
