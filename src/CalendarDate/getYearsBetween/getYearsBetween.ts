import { toParts } from '../../_internal/_calendarDate';
import type { DateParts } from '../../_internal/_civil';
import { getDaysInMonth } from '../../_internal/_civil';

import type { CalendarDate } from '../types';

/**
 * `start` から `end`（`start` 以降）までの満年数
 */
function _getFullYears(start: DateParts, end: DateParts): number {
  const years = end.year - start.year;
  // その年の記念日。うるう年でない年の2月29日は2月28日に揃える
  const anniversaryDay = Math.min(
    start.day,
    getDaysInMonth(end.year, start.month),
  );
  const beforeAnniversary =
    end.month < start.month ||
    (end.month === start.month && end.day < anniversaryDay);
  return beforeAnniversary ? years - 1 : years;
}

/**
 * 2つの日付の間の満年数（年齢など）
 *
 * 2月29日は、うるう年でない年には2月28日として数える（2024年2月29日生まれなら、2025年2月28日に1歳になる）。
 * `end` が `start` より前なら、負の数になる。
 * @param start 開始日（生年月日など）
 * @param end 終了日（基準の日）
 * @returns 満年数
 */
export default function getYearsBetween(
  start: CalendarDate,
  end: CalendarDate,
): number {
  if (end < start) {
    return -_getFullYears(toParts(end), toParts(start));
  }
  return _getFullYears(toParts(start), toParts(end));
}
