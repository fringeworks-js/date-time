import { validateWeekStart } from '../../_internal/_dayOfWeek';
import type { WeekStartOptions } from '../../types';
import type { DayOfWeek } from '../types';

/**
 * 7つの曜日を、週の始まりから順に並べる
 * デフォルトは日曜始まり（`[7, 1, 2, 3, 4, 5, 6]`）。曜日の見出しやチェックボックスに使う。
 * 表示用の名前は、`Intl.DateTimeFormat` に曜日の日付を渡して出す
 * @param options 週の始まりのオプション
 * @returns 7つの曜日
 * @throws {RangeError} 正しくない `weekStartsOn` を渡した場合
 */
export default function list(options: WeekStartOptions = {}): DayOfWeek[] {
  const weekStartsOn = validateWeekStart(options);
  return Array.from(
    { length: 7 },
    (_, index) => (((weekStartsOn - 1 + index) % 7) + 1) as DayOfWeek,
  );
}
