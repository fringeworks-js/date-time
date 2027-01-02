import { getTodayParts } from '../../_internal/_dayBoundary';
import { MONTH } from '../../_internal/_month';
import type { DayBoundaryOptions } from '../../types';
import type { Month } from '../types';

/**
 * 今月の月番号
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日の月になる。
 * `dayStartHour` を指定すると、その時刻より前は前日として扱う。
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @returns 月
 */
export default function now(options: DayBoundaryOptions = {}): Month {
  return getTodayParts(options, MONTH).month as Month;
}
