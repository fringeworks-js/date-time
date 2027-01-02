import type { Year } from '../../Year/types';
import type { DateTime } from '../types';

/**
 * 日時から年を取得する
 * @param dateTime 日時
 * @returns 年
 */
export default function getYear(dateTime: DateTime): Year {
  return Number(dateTime.slice(0, 4));
}
