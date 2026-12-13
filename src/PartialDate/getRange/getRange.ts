import { getDaysInMonth } from '../../_internal/_civil';
import { formatDate } from '../../_internal/_format';
import { getPartialDatePrecision } from '../../_internal/_partialDate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Bounded as BoundedDateRange } from '../../DateRange/types';
import type { PartialDate } from '../types';

/**
 * 精度が分からない日付が指しうる日付の範囲（両端を含む）
 * `'2026'` は `2026-01-01〜2026-12-31`、`'2026-12'` は `2026-12-01〜2026-12-31`、日付はその日だけ。
 * ほかの日付・範囲との判定は、この範囲を日付の範囲の関数に渡して行う
 * @param partialDate 精度が分からない日付
 * @returns 日付の範囲
 */
export default function getRange(partialDate: PartialDate): BoundedDateRange {
  const precision = getPartialDatePrecision(partialDate);
  if (precision === 'day') {
    const date = partialDate as CalendarDate;
    return { start: date, end: date };
  }
  const year = Number(partialDate.slice(0, 4));
  const isYear = precision === 'year';
  const startMonth = isYear ? 1 : Number(partialDate.slice(5, 7));
  const endMonth = isYear ? 12 : startMonth;
  return {
    start: formatDate(year, startMonth, 1) as CalendarDate,
    end: formatDate(
      year,
      endMonth,
      getDaysInMonth(year, endMonth),
    ) as CalendarDate,
  };
}
