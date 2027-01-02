import type { DateTime } from '../types';

/**
 * 日時から秒を取得する
 * @param dateTime 日時
 * @returns 0〜59
 */
export default function getSecond(dateTime: DateTime): number {
  return Number(dateTime.slice(17, 19));
}
