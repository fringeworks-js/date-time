import { createInvalidValueError } from '../../_internal/_errors';
import { readFields } from '../../_internal/_fields';
import {
  assertOrdinal,
  isYearNumber,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import { parseMonthOf } from '../../_internal/_fiscalMonth';
import {
  FISCAL_QUARTER,
  FISCAL_QUARTER_EXPECTED,
  fromFiscalQuarterParts,
  fromQuarterNumberChecked,
  getFiscalQuarterOf,
  isFiscalQuarter,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import type {
  ClosingDayOptions,
  FiscalYearOptions,
  ParseOptions,
} from '../../types';
import type { FiscalQuarter } from '../types';
import type { Fields } from './types';

/**
 * 文字列・オブジェクトを検証し、四半期に変換する
 *
 * 文字列は、四半期（`'2026-Q1'`）・年月・日付・日時を受け付ける。
 * 年月・日付・日時は、属する四半期に変換する（日付・日時には `closingDay`・`dayStartHour`・`timeZone` も使用することができる）。
 * オブジェクトは `{ fiscalYear, quarter }` を受け付ける。
 * @param value 文字列か `{ fiscalYear, quarter }`
 * @param options 年度の定義、締め日、文字列を読み取るときのオプション
 * @returns 四半期
 * @throws {RangeError} 四半期に変換できない場合
 */
export default function from(
  value: string | Fields,
  options: FiscalYearOptions & ClosingDayOptions & ParseOptions = {},
): FiscalQuarter {
  const definition = validateFiscalYearOptions(options);
  if (typeof value !== 'string') {
    const { fiscalYear, quarter } = readFields(
      value,
      ['fiscalYear', 'quarter'],
      FISCAL_QUARTER,
      '{ fiscalYear, quarter }',
    );
    if (!isYearNumber(fiscalYear)) {
      throw createInvalidValueError(
        FISCAL_QUARTER,
        value,
        'a fiscal year from 1 to 9999',
      );
    }
    assertOrdinal(quarter, 'quarter', 4);
    return fromFiscalQuarterParts({ fiscalYear, quarter });
  }
  if (isFiscalQuarter(value)) {
    return value;
  }
  const month = parseMonthOf(
    value,
    { kind: FISCAL_QUARTER, expected: FISCAL_QUARTER_EXPECTED },
    options,
  );
  return fromFiscalQuarterParts(
    fromQuarterNumberChecked(
      toQuarterNumber(getFiscalQuarterOf(month, definition)),
    ),
  );
}
