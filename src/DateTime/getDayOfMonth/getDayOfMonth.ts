import type { DateTime } from '../types';

/**
 * 日時から日を取得する
 * @param dateTime 日時
 * @returns 1〜31
 */
export default function getDayOfMonth(dateTime: DateTime): number {
  return Number(dateTime.slice(8, 10));
}
