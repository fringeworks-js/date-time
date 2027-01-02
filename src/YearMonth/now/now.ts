import { getTodayParts } from '../../_internal/_dayBoundary';
import { fromYearMonthParts, YEAR_MONTH } from '../../_internal/_yearMonth';
import type { DayBoundaryOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 今月
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日の月になる。
 * `dayStartHour` を指定すると、その時刻より前は前日として扱う（1日の0時台は前の月になる）。
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @returns 今月
 */
export default function now(options: DayBoundaryOptions = {}): YearMonth {
  return fromYearMonthParts(getTodayParts(options, YEAR_MONTH));
}
