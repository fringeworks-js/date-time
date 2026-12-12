import { timeFromDate } from '../../_internal/_timeDate';
import type { Time } from '../types';

/**
 * `Date` の UTC の時刻
 * 1秒より細かい値は切り捨てる
 * @param date `Date`
 * @returns 時刻
 * @throws {RangeError} 正しくない `Date` の場合
 */
export default function fromUtcDate(date: Date): Time {
  return timeFromDate(date, true);
}
