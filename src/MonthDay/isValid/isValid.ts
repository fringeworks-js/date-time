import { isMonthDay } from '../../_internal/_monthDay';
import type { MonthDay } from '../types';

/**
 * 値が持つ形（`'MM-DD'`）の、どこかの年に実在する月日か
 * `'02-29'` は `true`、`'04-31'` は `false`。`'--12-03'` は `MonthDay.from` は受け付けるが、ここでは `false`
 * @param value 確かめる値
 * @returns 月日なら `true`
 */
export default function isValid(value: unknown): value is MonthDay {
  return isMonthDay(value);
}
