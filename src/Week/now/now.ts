import { toDayNumber } from '../../_internal/_civil';
import { getTodayParts } from '../../_internal/_dayBoundary';
import { WEEK, getWeekOfChecked } from '../../_internal/_week';
import type { DayBoundaryOptions } from '../../types';
import type { Week } from '../types';

/**
 * 今週（ISO 週）
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日の週になる。
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @returns 今週
 */
export default function now(options: DayBoundaryOptions = {}): Week {
  const { year, month, day } = getTodayParts(options, WEEK);
  return getWeekOfChecked(toDayNumber(year, month, day));
}
