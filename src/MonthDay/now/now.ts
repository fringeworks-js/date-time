import { getTodayParts } from '../../_internal/_dayBoundary';
import { fromMonthDayParts, MONTH_DAY } from '../../_internal/_monthDay';
import type { DayBoundaryOptions } from '../../types';
import type { MonthDay } from '../types';

/**
 * 今日の月日
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日の月日になる。
 * `dayStartHour` を指定すると、その時刻より前は前日として扱う。
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @returns 月日
 */
export default function now(options: DayBoundaryOptions = {}): MonthDay {
  return fromMonthDayParts(getTodayParts(options, MONTH_DAY));
}
