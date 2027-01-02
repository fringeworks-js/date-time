import { getDayOfWeek, toDayNumber } from '../../_internal/_civil';
import { readDate } from '../../_internal/_date';
import { DAY_OF_WEEK } from '../../_internal/_dayOfWeek';
import type { DayOfWeek } from '../types';

/**
 * `Date` の UTC での曜日
 *
 * `Date#getUTCDay()` と異なり、日曜は 7。
 * @param date `Date`
 * @returns 曜日
 * @throws {RangeError} 不正な `Date` の場合や、0001〜9999 年に収まらない場合
 */
export default function fromUtcDate(date: Date): DayOfWeek {
  const { year, month, day } = readDate(date, true, DAY_OF_WEEK);
  return getDayOfWeek(toDayNumber(year, month, day)) as DayOfWeek;
}
