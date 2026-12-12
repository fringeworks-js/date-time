import type { ExtendedTime } from '../types';

/**
 * 基準の日から何日後か（`'25:30:00'` は 1、`'23:00:00'` は 0）
 * @param extendedTime 24時を超える時刻
 * @returns 0 か 1
 */
export default function getDayOffset(extendedTime: ExtendedTime): number {
  return Number(extendedTime.slice(0, 2)) >= 24 ? 1 : 0;
}
