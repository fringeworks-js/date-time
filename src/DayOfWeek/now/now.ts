import { getDayOfWeek, toDayNumber } from '../../_internal/_civil';
import { getTodayParts } from '../../_internal/_dayBoundary';
import { DAY_OF_WEEK } from '../../_internal/_dayOfWeek';
import type { DayBoundaryOptions } from '../../types';
import type { DayOfWeek } from '../types';

/**
 * 今日の曜日
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日の曜日になる。
 * `dayStartHour` を指定すると、その時刻より前は前日として扱う。
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @returns 曜日
 */
export default function now(options: DayBoundaryOptions = {}): DayOfWeek {
  const { year, month, day } = getTodayParts(options, DAY_OF_WEEK);
  return getDayOfWeek(toDayNumber(year, month, day)) as DayOfWeek;
}
