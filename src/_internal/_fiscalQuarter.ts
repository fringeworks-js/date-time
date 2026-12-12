import type { Bounded as BoundedDateRange } from '../DateRange/types';
import type { FiscalQuarter } from '../FiscalQuarter/types';
import type { Bounded as BoundedYearMonthRange } from '../YearMonthRange/types';
import { fromDayNumberChecked } from './_calendarDate';
import { getRangeDayNumbers } from './_closingDay';
import { createOutOfRangeError } from './_errors';
import type { FiscalYearDefinition } from './_fiscal';
import {
  getFiscalMonthOf,
  getFiscalYearOf,
  getStartMonthNumber,
  isYearNumber,
} from './_fiscal';
import { pad } from './_format';
import type { YearMonthParts } from './_yearMonth';
import {
  fromMonthNumber,
  fromMonthNumberChecked,
  fromYearMonthParts,
} from './_yearMonth';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const FISCAL_QUARTER = 'FiscalQuarter';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const FISCAL_QUARTER_EXPECTED = '"YYYY-Qn" (years 0001-9999)';

/**
 * 四半期の持つ形
 */
const FISCAL_QUARTER_PATTERN = /^(\d{4})-Q([1-4])$/;

/**
 * 年度と、何番目の四半期か
 */
export type FiscalQuarterParts = {
  fiscalYear: number;
  quarter: number;
};

/**
 * 持つ形で、正しい四半期か
 * @param value 値
 */
export function isFiscalQuarter(value: unknown): value is FiscalQuarter {
  if (typeof value !== 'string') {
    return false;
  }
  const match = FISCAL_QUARTER_PATTERN.exec(value);
  return match !== null && isYearNumber(Number(match[1]));
}

/**
 * 四半期を年度と番号にする（確かめた値を受け取る）
 * @param fiscalQuarter 四半期
 */
export function toFiscalQuarterParts(
  fiscalQuarter: FiscalQuarter,
): FiscalQuarterParts {
  return {
    fiscalYear: Number(fiscalQuarter.slice(0, 4)),
    quarter: Number(fiscalQuarter.slice(6, 7)),
  };
}

/**
 * 年度と番号を四半期にする（確かめた値を受け取る）
 * @param parts 年度と番号
 */
export function fromFiscalQuarterParts({
  fiscalYear,
  quarter,
}: FiscalQuarterParts): FiscalQuarter {
  return `${pad(fiscalYear, 4)}-Q${String(quarter)}` as FiscalQuarter;
}

/**
 * 四半期を、通しの四半期の数にする
 * @param parts 年度と番号
 */
export function toQuarterNumber({
  fiscalYear,
  quarter,
}: FiscalQuarterParts): number {
  return fiscalYear * 4 + quarter - 1;
}

/**
 * 通しの四半期の数を、年度と番号にする。年度が 1〜9999 を外れたら `RangeError`
 * @param quarterNumber 通しの四半期の数
 */
export function fromQuarterNumberChecked(
  quarterNumber: number,
): FiscalQuarterParts {
  const fiscalYear = Math.floor(quarterNumber / 4);
  if (!isYearNumber(fiscalYear)) {
    throw createOutOfRangeError(FISCAL_QUARTER);
  }
  return { fiscalYear, quarter: quarterNumber - fiscalYear * 4 + 1 };
}

/**
 * 年月がどの四半期か（範囲は確かめない）
 * @param parts 年・月
 * @param definition 年度の定義
 */
export function getFiscalQuarterOf(
  parts: YearMonthParts,
  definition: FiscalYearDefinition,
): FiscalQuarterParts {
  return {
    fiscalYear: getFiscalYearOf(parts, definition),
    quarter: Math.ceil(getFiscalMonthOf(parts, definition) / 3),
  };
}

/**
 * 年度の最初の月から何か月かの範囲を、年月の範囲にする
 * @param fiscalYear 年度
 * @param firstMonth 年度の何か月目から（0 から数える）
 * @param months 月の数
 * @param definition 年度の定義
 * @param kind 範囲を外れたときのエラーに出す値の種類の名前
 */
export function getFiscalYearMonthRange(
  fiscalYear: number,
  firstMonth: number,
  months: number,
  definition: FiscalYearDefinition,
  kind: string,
): BoundedYearMonthRange {
  const start = getStartMonthNumber(fiscalYear, definition) + firstMonth;
  return {
    start: fromYearMonthParts(fromMonthNumberChecked(start, kind)),
    end: fromYearMonthParts(fromMonthNumberChecked(start + months - 1, kind)),
  };
}

/**
 * 年度の最初の月から何か月かの範囲を、日付の範囲にする（締め日を考える）
 * @param fiscalYear 年度
 * @param firstMonth 年度の何か月目から（0 から数える）
 * @param months 月の数
 * @param definition 年度の定義
 * @param closingDay 締め日（確かめた値）
 */
export function getFiscalDateRange(
  fiscalYear: number,
  firstMonth: number,
  months: number,
  definition: FiscalYearDefinition,
  closingDay: number | undefined,
): BoundedDateRange {
  const start = getStartMonthNumber(fiscalYear, definition) + firstMonth;
  return {
    start: fromDayNumberChecked(
      getRangeDayNumbers(fromMonthNumber(start), closingDay).start,
    ),
    end: fromDayNumberChecked(
      getRangeDayNumbers(fromMonthNumber(start + months - 1), closingDay).end,
    ),
  };
}
