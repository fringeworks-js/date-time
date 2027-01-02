import { assertDayOfWeek, validateWeekStart } from '../../_internal/_dayOfWeek';
import type { WeekStartOptions } from '../../types';
import type { DayOfWeek } from '../types';

/**
 * 2つの曜日を、週の最初の曜日から数えて比較する
 *
 * デフォルトは日曜始まり（日曜が最初、土曜が最後）。`{ weekStartsOn: 1 }` なら月曜始まり。
 * `Array#sort` の比較関数としてそのまま渡すことができる（`days.sort(DayOfWeek.compare)`）。
 * @param a 曜日
 * @param b 曜日
 * @param options 週の最初の曜日のオプション
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 * @throws {RangeError} 曜日が不正な場合
 */
export default function compare(
  a: DayOfWeek,
  b: DayOfWeek,
  options: WeekStartOptions = {},
): -1 | 0 | 1 {
  assertDayOfWeek(a, 'a');
  assertDayOfWeek(b, 'b');
  const weekStartsOn = validateWeekStart(options);
  const key = (dayOfWeek: number) => (dayOfWeek - weekStartsOn + 7) % 7;
  return Math.sign(key(a) - key(b)) as -1 | 0 | 1;
}
