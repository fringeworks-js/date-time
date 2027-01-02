import { validateWeekStart } from '../../_internal/_dayOfWeek';
import type { WeekStartOptions } from '../../types';
import type { DayOfWeek } from '../types';

/**
 * 7つの曜日を、週の最初の曜日から順に並べる
 *
 * デフォルトは日曜始まり（`[7, 1, 2, 3, 4, 5, 6]`）。曜日の見出しやチェックボックスに使う。
 * 曜日の表示名は、その曜日の日付を `Intl.DateTimeFormat` に渡して作る。
 * @param options 週の最初の曜日のオプション
 * @returns 7つの曜日
 * @throws {RangeError} `weekStartsOn` が不正な場合
 */
export default function list(options: WeekStartOptions = {}): DayOfWeek[] {
  const weekStartsOn = validateWeekStart(options);
  return Array.from(
    { length: 7 },
    (_, index) => (((weekStartsOn - 1 + index) % 7) + 1) as DayOfWeek,
  );
}
