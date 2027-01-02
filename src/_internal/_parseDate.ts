import type { ParseOptions } from '../types';
import type { DateParts } from './_civil';
import { toDateParts, validateDayStartHour } from './_dayBoundary';
import { createInvalidValueError } from './_errors';
import type { ParseTarget } from './_parseDateTime';
import { parseDateTime, validateParseOptions } from './_parseDateTime';

/**
 * 日付・日時の文字列を、どの日かとして読む（`from` の共通の約束事）
 * 日時は `dayStartHour` を考える。年月の文字列は `RangeError`
 * @param value 文字列
 * @param target 値の種類とその期待する形（エラーのメッセージに使う）
 * @param options 文字列を読み取るときのオプション
 */
export function parseDateParts(
  value: string,
  target: ParseTarget,
  options: ParseOptions,
): DateParts {
  validateParseOptions(options);
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const { precision, wallClock } = parseDateTime(value, target, options);
  if (precision === 'month') {
    throw createInvalidValueError(target.kind, value, target.expected);
  }
  if (precision === 'second') {
    return toDateParts(wallClock, dayStartHour, target.kind);
  }
  const { year, month, day } = wallClock;
  return { year, month, day };
}
