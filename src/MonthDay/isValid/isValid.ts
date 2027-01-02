import { isMonthDay } from '../../_internal/_monthDay';
import type { MonthDay } from '../types';

/**
 * 値が `'MM-DD'` 形式の、いずれかの年に実在する月日かどうか
 *
 * `'02-29'` は `true`、`'04-31'` は `false`。`'--12-03'` は `false`（`MonthDay.from` は受け付ける）。
 * @param value 判定する値
 * @returns 月日なら `true`
 */
export default function isValid(value: unknown): value is MonthDay {
  return isMonthDay(value);
}
