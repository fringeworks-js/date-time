import type { Month } from '../../Month/types';
import { toMonthDayParts } from '../../_internal/_monthDay';
import type { MonthDay } from '../types';

/**
 * 月日から月を取得する
 * @param monthDay 月日
 * @returns 月（1〜12）
 */
export default function getMonth(monthDay: MonthDay): Month {
  return toMonthDayParts(monthDay).month as Month;
}
