import type { DateTime } from '../types';

/**
 * 日時から時を取得する
 * @param dateTime 日時
 * @returns 0〜23
 */
export default function getHour(dateTime: DateTime): number {
  return Number(dateTime.slice(11, 13));
}
