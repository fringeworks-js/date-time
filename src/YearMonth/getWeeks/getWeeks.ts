import { fromDayNumberChecked } from '../../_internal/_calendarDate';
import { getDayOfWeek } from '../../_internal/_civil';
import { getRangeDayNumbers } from '../../_internal/_closingDay';
import { normalizeDayOfWeek } from '../../_internal/_dayOfWeek';
import { createInvalidOptionError } from '../../_internal/_errors';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { CalendarDate } from '../../CalendarDate/types';
import type { YearMonth } from '../types';
import type { GetWeeksOptions } from './types';

/**
 * 月のカレンダーの週の並び
 * 1週は7日の配列で、週の始まりはデフォルトで日曜（`weekStartsOn`）。
 * 月の外の日は、デフォルトで前後の月の日付になる。`outsideDays: 'null'` で `null` になる。
 * 月の外の日かは `YearMonth.contains` で見分けられる。
 * ISO 8601 の週（月曜始まりで、年をまたぐ週の数え方が決まっている週）とは別のもの
 * @param yearMonth 年月
 * @param options オプション
 * @returns 週の配列（4〜6週）
 * @throws {RangeError} 正しくないオプションを渡した場合や、月の外の日が 0001〜9999 年を外れる場合
 */
export default function getWeeks(
  yearMonth: YearMonth,
  options?: GetWeeksOptions & { outsideDays?: 'date' },
): CalendarDate[][];
export default function getWeeks(
  yearMonth: YearMonth,
  options: GetWeeksOptions & { outsideDays: 'null' },
): (CalendarDate | null)[][];
export default function getWeeks(
  yearMonth: YearMonth,
  options?: GetWeeksOptions,
): (CalendarDate | null)[][];
export default function getWeeks(
  yearMonth: YearMonth,
  options: GetWeeksOptions = {},
): (CalendarDate | null)[][] {
  const { outsideDays = 'date' } = options;
  if (outsideDays !== 'date' && outsideDays !== 'null') {
    throw createInvalidOptionError(
      'outsideDays',
      outsideDays,
      "'date' or 'null'",
    );
  }
  const weekStartsOn = normalizeDayOfWeek(
    options.weekStartsOn ?? 7,
    'weekStartsOn',
  );
  const { start, end } = getRangeDayNumbers(
    toYearMonthParts(yearMonth),
    undefined,
  );
  const first = start - ((getDayOfWeek(start) - weekStartsOn + 7) % 7);
  const weekEndsOn = ((weekStartsOn + 5) % 7) + 1;
  const last = end + ((weekEndsOn - getDayOfWeek(end) + 7) % 7);
  const weeks: (CalendarDate | null)[][] = [];
  for (let weekStart = first; weekStart <= last; weekStart += 7) {
    const week: (CalendarDate | null)[] = [];
    for (let dayNumber = weekStart; dayNumber < weekStart + 7; dayNumber += 1) {
      const isOutside = dayNumber < start || dayNumber > end;
      week.push(
        isOutside && outsideDays === 'null'
          ? null
          : fromDayNumberChecked(dayNumber),
      );
    }
    weeks.push(week);
  }
  return weeks;
}
