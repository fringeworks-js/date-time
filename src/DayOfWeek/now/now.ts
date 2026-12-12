import { getDayOfWeek, toDayNumber } from '../../_internal/_civil';
import { getTodayParts } from '../../_internal/_dayBoundary';
import { DAY_OF_WEEK } from '../../_internal/_dayOfWeek';
import type { DayBoundaryOptions } from '../../types';
import type { DayOfWeek } from '../types';

/**
 * 今日の曜日
 * `timeZone` を省くと、実行している環境のローカルの今日の曜日になる。
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日として扱う
 * @param options 場所と1日の区切りのオプション
 * @returns 曜日
 */
export default function now(options: DayBoundaryOptions = {}): DayOfWeek {
  const { year, month, day } = getTodayParts(options, DAY_OF_WEEK);
  return getDayOfWeek(toDayNumber(year, month, day)) as DayOfWeek;
}
