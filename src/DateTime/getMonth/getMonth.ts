import type { Month } from '../../Month/types';
import type { DateTime } from '../types';

/**
 * 日時の月の数
 * @param dateTime 日時
 * @returns 1〜12
 */
export default function getMonth(dateTime: DateTime): Month {
  return Number(dateTime.slice(5, 7)) as Month;
}
