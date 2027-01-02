import type { DateTime } from '../types';

/**
 * 日時から分を取得する
 * @param dateTime 日時
 * @returns 0〜59
 */
export default function getMinute(dateTime: DateTime): number {
  return Number(dateTime.slice(14, 16));
}
