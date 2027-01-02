import type { ExtendedTime } from '../types';

/**
 * 24時を超える時刻から分を取得する
 * @param extendedTime 24時を超える時刻
 * @returns 0〜59
 */
export default function getMinute(extendedTime: ExtendedTime): number {
  return Number(extendedTime.slice(3, 5));
}
