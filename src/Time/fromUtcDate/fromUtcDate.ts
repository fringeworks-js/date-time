import { timeFromDate } from '../../_internal/_timeDate';
import type { Time } from '../types';

/**
 * `Date` の UTC での時刻
 *
 * 1秒未満は切り捨てる。
 * @param date `Date`
 * @returns 時刻
 * @throws {RangeError} 不正な `Date` の場合
 */
export default function fromUtcDate(date: Date): Time {
  return timeFromDate(date, true);
}
