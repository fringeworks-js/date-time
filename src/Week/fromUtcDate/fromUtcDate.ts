import { toDayNumber } from '../../_internal/_civil';
import { readDate } from '../../_internal/_date';
import { WEEK, getWeekOfChecked } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * `Date` が UTC でどの週か
 * @param date `Date`
 * @returns 週
 * @throws {RangeError} 正しくない `Date` や、範囲を外れる場合
 */
export default function fromUtcDate(date: Date): Week {
  const { year, month, day } = readDate(date, true, WEEK);
  return getWeekOfChecked(toDayNumber(year, month, day));
}
