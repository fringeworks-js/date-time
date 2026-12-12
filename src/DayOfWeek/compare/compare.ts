import { assertDayOfWeek, validateWeekStart } from '../../_internal/_dayOfWeek';
import type { WeekStartOptions } from '../../types';
import type { DayOfWeek } from '../types';

/**
 * 2つの曜日の前後を、週の始まりから数えて比べる
 * デフォルトは日曜始まり（日曜が最初、土曜が最後）。`{ weekStartsOn: 1 }` なら月曜始まり。
 * `Array#sort` の比較の関数としてそのまま渡せる（`days.sort(DayOfWeek.compare)`）
 * @param a 曜日
 * @param b 曜日
 * @param options 週の始まりのオプション
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 * @throws {RangeError} 正しくない曜日を渡した場合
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
