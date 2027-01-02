import { toMonthDayParts } from '../../_internal/_monthDay';
import type { MonthDay } from '../types';

/**
 * 月日から日を取得する
 * @param monthDay 月日
 * @returns 1〜31
 */
export default function getDayOfMonth(monthDay: MonthDay): number {
  return toMonthDayParts(monthDay).day;
}
