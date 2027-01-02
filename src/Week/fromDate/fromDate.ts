import { toDayNumber } from '../../_internal/_civil';
import { readDate } from '../../_internal/_date';
import { WEEK, getWeekOfChecked } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * `Date` がローカルで属する週
 * @param date `Date`
 * @returns 週
 * @throws {RangeError} 不正な `Date` の場合や、範囲に収まらない場合
 */
export default function fromDate(date: Date): Week {
  const { year, month, day } = readDate(date, false, WEEK);
  return getWeekOfChecked(toDayNumber(year, month, day));
}
