import type { ClosingDayOptions } from '../types';
import type { DateParts } from './_civil';
import { getDaysInMonth, toDayNumber } from './_civil';
import { createInvalidOptionError } from './_errors';
import type { YearMonthParts } from './_yearMonth';
import {
  fromMonthNumberChecked,
  toMonthNumber,
  YEAR_MONTH,
} from './_yearMonth';

/**
 * 締め日を確かめて返す。末日締め（`'last'`・省略）は `undefined`
 * @param options 締め日のオプション
 */
export function validateClosingDay(
  options: ClosingDayOptions,
): number | undefined {
  const { closingDay } = options;
  if (closingDay === undefined || closingDay === 'last') {
    return undefined;
  }
  if (!Number.isInteger(closingDay) || closingDay < 1 || closingDay > 31) {
    throw createInvalidOptionError(
      'closingDay',
      closingDay,
      "an integer from 1 to 31, or 'last'",
    );
  }
  return closingDay;
}

/**
 * ある月の締めの日（その月の日数より大きい締め日は末日にする）
 * @param parts 年・月
 * @param closingDay 締め日（確かめた値）。`undefined` は末日
 */
export function getClosingDate(
  { year, month }: YearMonthParts,
  closingDay: number | undefined,
): number {
  const daysInMonth = getDaysInMonth(year, month);
  return closingDay === undefined
    ? daysInMonth
    : Math.min(closingDay, daysInMonth);
}

/**
 * 日付が何月分かを、通しの月の数で返す（締め日を考える。範囲は確かめない）
 * その月の締めの日より後の日は、次の月の分になる
 * @param parts 日付の年・月・日
 * @param closingDay 締め日（確かめた値）。`undefined` は末日
 */
export function getMonthNumberOf(
  parts: DateParts,
  closingDay: number | undefined,
): number {
  const monthNumber = toMonthNumber(parts);
  return parts.day <= getClosingDate(parts, closingDay)
    ? monthNumber
    : monthNumber + 1;
}

/**
 * 日付が何月分か（締め日を考える）
 * @param parts 日付の年・月・日
 * @param closingDay 締め日（確かめた値）。`undefined` は末日
 * @throws {RangeError} 9999年12月より後になる場合
 */
export function getYearMonthOf(
  parts: DateParts,
  closingDay: number | undefined,
): YearMonthParts {
  return fromMonthNumberChecked(
    getMonthNumberOf(parts, closingDay),
    YEAR_MONTH,
  );
}

/**
 * ある月（締めの期間）の最初の日と最後の日を、通し日数で返す（範囲は確かめない）
 * 締め日があれば、前の月の締めの日の次の日から、その月の締めの日まで
 * @param parts 年・月
 * @param closingDay 締め日（確かめた値）。`undefined` は末日
 */
export function getRangeDayNumbers(
  parts: YearMonthParts,
  closingDay: number | undefined,
): { start: number; end: number } {
  const end = toDayNumber(
    parts.year,
    parts.month,
    getClosingDate(parts, closingDay),
  );
  if (closingDay === undefined) {
    return { start: toDayNumber(parts.year, parts.month, 1), end };
  }
  // 前の月は 0000年12月になることがあるが、通し日数の計算は 0 年でも成り立つ
  const previousNumber = toMonthNumber(parts) - 1;
  const previous = {
    year: Math.floor(previousNumber / 12),
    month: (previousNumber % 12) + 1,
  };
  const start =
    toDayNumber(
      previous.year,
      previous.month,
      getClosingDate(previous, closingDay),
    ) + 1;
  return { start, end };
}
