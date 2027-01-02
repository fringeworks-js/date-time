import { isDayOfWeek } from '../../_internal/_dayOfWeek';
import type { DayOfWeek } from '../types';

/**
 * 値が曜日（ISO 8601 の 1〜7 の整数）かどうか
 *
 * `Date#getDay()` の日曜の `0` は `false`（`DayOfWeek.from` は受け付ける）。
 * @param value 判定する値
 * @returns 曜日なら `true`
 */
export default function isValid(value: unknown): value is DayOfWeek {
  return isDayOfWeek(value);
}
