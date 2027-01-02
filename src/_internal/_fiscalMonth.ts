import type { ClosingDayOptions, ParseOptions } from '../types';
import type { DateParts } from './_civil';
import { getMonthNumberOf, validateClosingDay } from './_closingDay';
import { readDate } from './_date';
import { toDateParts, validateDayStartHour } from './_dayBoundary';
import type { ParseTarget } from './_parseDateTime';
import { parseDateTime, validateParseOptions } from './_parseDateTime';
import type { LinearValue } from './_values';
import { readLinearValue } from './_values';
import type { YearMonthParts } from './_yearMonth';
import { fromMonthNumber } from './_yearMonth';

/**
 * 日付が何月分か（締め日を考える。範囲は確かめない）
 * @param parts 日付の年・月・日
 * @param closingDay 締め日（確かめた値）
 */
export function getMonthOf(
  parts: DateParts,
  closingDay: number | undefined,
): YearMonthParts {
  return fromMonthNumber(getMonthNumberOf(parts, closingDay));
}

/**
 * 年月・日付・日時の文字列が何月分か（`from` の共通の約束事。範囲は確かめない）
 * 日付・日時は締め日と日付が変わる時刻を考慮する
 * @param value 文字列
 * @param target 値の種類とその期待する形（エラーのメッセージに使う）
 * @param options 文字列を読み取るときのオプションと締め日
 */
export function parseMonthOf(
  value: string,
  target: ParseTarget,
  options: ParseOptions & ClosingDayOptions,
): YearMonthParts {
  validateParseOptions(options);
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const closingDay = validateClosingDay(options);
  const { precision, wallClock } = parseDateTime(value, target, options);
  if (precision === 'month') {
    return wallClock;
  }
  return getMonthOf(
    precision === 'second'
      ? toDateParts(wallClock, dayStartHour, target.kind)
      : wallClock,
    closingDay,
  );
}

/**
 * `Date` が何月分か（締め日を考える。範囲は確かめない）
 * @param date `Date`
 * @param utc UTC で読むか
 * @param options 締め日のオプション
 * @param kind エラーのメッセージに出す値の種類の名前
 */
export function getMonthOfDate(
  date: Date,
  utc: boolean,
  options: ClosingDayOptions,
  kind: string,
): YearMonthParts {
  const closingDay = validateClosingDay(options);
  return getMonthOf(readDate(date, utc, kind), closingDay);
}

/**
 * 年月・日付・日時の値が何月分か（日付・日時は締め日を考える。範囲は確かめない）
 * @param value 年月・日付・日時
 * @param options 締め日のオプション
 */
export function getMonthOfValue(
  value: LinearValue,
  options: ClosingDayOptions,
): YearMonthParts {
  const closingDay = validateClosingDay(options);
  const parts = readLinearValue(value);
  return parts.precision === 'month' ? parts : getMonthOf(parts, closingDay);
}
