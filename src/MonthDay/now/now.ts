import { getTodayParts } from '../../_internal/_dayBoundary';
import { fromMonthDayParts, MONTH_DAY } from '../../_internal/_monthDay';
import type { DayBoundaryOptions } from '../../types';
import type { MonthDay } from '../types';

/**
 * 今日の月日
 * `timeZone` を省くと、実行している環境のローカルの今日の月日になる。
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日として扱う
 * @param options 場所と1日の区切りのオプション
 * @returns 月日
 */
export default function now(options: DayBoundaryOptions = {}): MonthDay {
  return fromMonthDayParts(getTodayParts(options, MONTH_DAY));
}
