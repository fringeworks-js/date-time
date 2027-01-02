import { getTodayParts } from '../../_internal/_dayBoundary';
import { YEAR } from '../../_internal/_year';
import type { DayBoundaryOptions } from '../../types';
import type { Year } from '../types';

/**
 * 今年
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日の年になる。
 * `dayStartHour` を指定すると、その時刻より前は前日として扱う。
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @returns 今年
 */
export default function now(options: DayBoundaryOptions = {}): Year {
  return getTodayParts(options, YEAR).year;
}
