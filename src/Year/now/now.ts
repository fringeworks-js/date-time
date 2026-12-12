import { getTodayParts } from '../../_internal/_dayBoundary';
import { YEAR } from '../../_internal/_year';
import type { DayBoundaryOptions } from '../../types';
import type { Year } from '../types';

/**
 * 今年
 * `timeZone` を省くと、実行している環境のローカルの今日の年になる。
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日として扱う
 * @param options 場所と1日の区切りのオプション
 * @returns 今年
 */
export default function now(options: DayBoundaryOptions = {}): Year {
  return getTodayParts(options, YEAR).year;
}
