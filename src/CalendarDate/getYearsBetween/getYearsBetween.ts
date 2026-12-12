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
 * 2月29日の記念日は、うるう年でない年は2月28日として数える
 * （2024年2月29日生まれは、2025年2月28日に1歳）。
 * `end` が `start` より前なら、入れ替えて数えた年数を負の数にする
 * @param start 始まりの日付（生年月日など）
 * @param end 終わりの日付（基準の日）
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
