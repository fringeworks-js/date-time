import type { DateTime } from '../types';

/**
 * 日時の分の数
 * @param dateTime 日時
 * @returns 0〜59
 */
export default function getMinute(dateTime: DateTime): number {
  return Number(dateTime.slice(14, 16));
}
