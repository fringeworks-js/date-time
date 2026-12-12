import type { Month } from '../Month/types';
import type { MonthStartOptions } from '../types';
import { createInvalidOptionError, createInvalidValueError } from './_errors';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const MONTH = 'Month';

/**
 * 月（1〜12 の整数）か
 * @param value 値
 */
export function isMonth(value: unknown): value is Month {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 12
  );
}

/**
 * 月を確かめる
 * `0` は `Date#getMonth()` の数を渡した誤りとして、`Month.fromDate` を案内する
 * @param value 値
 * @param kind エラーのメッセージに出す値の種類・引数の名前
 */
export function assertMonth(
  value: unknown,
  kind = MONTH,
): asserts value is Month {
  if (isMonth(value)) {
    return;
  }
  if (value === 0) {
    throw createInvalidValueError(
      kind,
      value,
      'an integer from 1 (January) to 12 (December). Date#getMonth() counts from 0; use Month.fromDate(date) to read a Date',
    );
  }
  throw createInvalidValueError(
    kind,
    value,
    'an integer from 1 (January) to 12 (December)',
  );
}

/**
 * 並べるときの年の始まりの月を確かめる（デフォルトは 1）
 * @param options 年の始まりのオプション
 */
export function validateMonthStart(options: MonthStartOptions): Month {
  const { startMonth = 1 } = options;
  if (!isMonth(startMonth)) {
    throw createInvalidOptionError(
      'startMonth',
      startMonth,
      'an integer from 1 to 12',
    );
  }
  return startMonth;
}
