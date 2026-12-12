import { toDayNumber } from '../../_internal/_civil';
import { getTodayParts } from '../../_internal/_dayBoundary';
import { WEEK, getWeekOfChecked } from '../../_internal/_week';
import type { DayBoundaryOptions } from '../../types';
import type { Week } from '../types';

/**
 * 今週（ISO の週）
 * `timeZone` を省くと、実行している環境のローカルの今日の週になる
 * @param options 場所と1日の区切りのオプション
 * @returns 今週
 */
export default function now(options: DayBoundaryOptions = {}): Week {
  const { year, month, day } = getTodayParts(options, WEEK);
  return getWeekOfChecked(toDayNumber(year, month, day));
}
