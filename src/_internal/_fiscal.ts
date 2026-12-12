import type { FiscalYearOptions } from '../types';
import { MAX_YEAR, MIN_YEAR } from './_civil';
import {
  createInvalidOptionError,
  createInvalidValueError,
  createOutOfRangeError,
} from './_errors';
import type { YearMonthParts } from './_yearMonth';
import { fromMonthNumberChecked, toMonthNumber } from './_yearMonth';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const FISCAL_YEAR = 'FiscalYear';

/**
 * 確かめた年度の定義
 */
export type FiscalYearDefinition = {
  startMonth: number;
  naming: 'startYear' | 'endYear';
};

/**
 * 年度の定義のオプションを確かめ、既定値を補う
 * @param options 年度の定義のオプション
 */
export function validateFiscalYearOptions(
  options: FiscalYearOptions,
): FiscalYearDefinition {
  const { startMonth = 4, naming = 'startYear' } = options;
  if (!Number.isInteger(startMonth) || startMonth < 1 || startMonth > 12) {
    throw createInvalidOptionError(
      'startMonth',
      startMonth,
      'an integer from 1 to 12',
    );
  }
  if (naming !== 'startYear' && naming !== 'endYear') {
    throw createInvalidOptionError(
      'naming',
      naming,
      "'startYear' or 'endYear'",
    );
  }
  return { startMonth, naming };
}

/**
 * 年度の数と、始まりの年の差（終わりの年で呼び、1月始まりでなければ 1）
 */
function _getNamingOffset(definition: FiscalYearDefinition): number {
  return definition.naming === 'endYear' && definition.startMonth !== 1 ? 1 : 0;
}

/**
 * 年月がどの年度か（範囲は確かめない）
 * @param parts 年・月
 * @param definition 年度の定義
 */
export function getFiscalYearOf(
  { year, month }: YearMonthParts,
  definition: FiscalYearDefinition,
): number {
  const startYear = month >= definition.startMonth ? year : year - 1;
  return startYear + _getNamingOffset(definition);
}

/**
 * 年月が年度の何か月目か（1〜12）
 * @param parts 年・月
 * @param definition 年度の定義
 */
export function getFiscalMonthOf(
  { month }: YearMonthParts,
  definition: FiscalYearDefinition,
): number {
  return ((month - definition.startMonth + 12) % 12) + 1;
}

/**
 * 年度の始まりの月を、通しの月の数で返す（範囲は確かめない）
 * @param fiscalYear 年度
 * @param definition 年度の定義
 */
export function getStartMonthNumber(
  fiscalYear: number,
  definition: FiscalYearDefinition,
): number {
  return toMonthNumber({
    year: fiscalYear - _getNamingOffset(definition),
    month: definition.startMonth,
  });
}

/**
 * 年度の何か月目かの年月（範囲を外れたら `RangeError`）
 * @param fiscalYear 年度
 * @param fiscalMonth 年度の何か月目か（1〜12）
 * @param definition 年度の定義
 * @param kind 範囲を外れたときのエラーに出す値の種類の名前
 */
export function getYearMonthOfFiscalMonth(
  fiscalYear: number,
  fiscalMonth: number,
  definition: FiscalYearDefinition,
  kind: string,
): YearMonthParts {
  return fromMonthNumberChecked(
    getStartMonthNumber(fiscalYear, definition) + fiscalMonth - 1,
    kind,
  );
}

/**
 * 年・年度の数（1〜9999 の整数）か
 * @param value 値
 */
export function isYearNumber(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= MIN_YEAR &&
    value <= MAX_YEAR
  );
}

/**
 * 年・年度の数を確かめる
 * @param value 値
 * @param kind エラーのメッセージに出す値の種類の名前
 */
export function assertYearNumber(value: number, kind: string): void {
  if (!isYearNumber(value)) {
    throw createInvalidValueError(kind, value, 'an integer from 1 to 9999');
  }
}

/**
 * 計算した年・年度の数が範囲の中かを確かめて返す
 * @param value 値
 * @param kind エラーのメッセージに出す値の種類の名前
 */
export function checkYearNumber(value: number, kind: string): number {
  if (value < MIN_YEAR || value > MAX_YEAR) {
    throw createOutOfRangeError(kind);
  }
  return value;
}

/**
 * 年度の何か月目かを確かめる
 * @param value 値
 * @param name エラーのメッセージに出す名前
 * @param max 最大値（月は 12、四半期は 4）
 */
export function assertOrdinal(value: number, name: string, max: number): void {
  if (!Number.isInteger(value) || value < 1 || value > max) {
    throw createInvalidOptionError(
      name,
      value,
      `an integer from 1 to ${String(max)}`,
    );
  }
}
