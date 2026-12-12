import { getTodayParts } from '../../_internal/_dayBoundary';
import { MONTH } from '../../_internal/_month';
import type { DayBoundaryOptions } from '../../types';
import type { Month } from '../types';

/**
 * 今月の月
 * `timeZone` を省くと、実行している環境のローカルの今日の月になる。
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日として扱う
 * @param options 場所と1日の区切りのオプション
 * @returns 月
 */
export default function now(options: DayBoundaryOptions = {}): Month {
  return getTodayParts(options, MONTH).month as Month;
}
