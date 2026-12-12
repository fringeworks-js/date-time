import { getTodayParts } from '../../_internal/_dayBoundary';
import { fromYearMonthParts, YEAR_MONTH } from '../../_internal/_yearMonth';
import type { DayBoundaryOptions } from '../../types';
import type { YearMonth } from '../types';

/**
 * 今月
 * `timeZone` を省くと、実行している環境のローカルの今日の月になる。
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日として扱う（1日の0時台は前の月になる）
 * @param options 場所と1日の区切りのオプション
 * @returns 今月
 */
export default function now(options: DayBoundaryOptions = {}): YearMonth {
  return fromYearMonthParts(getTodayParts(options, YEAR_MONTH));
}
