import { getTodayParts } from '../../_internal/_dayBoundary';
import {
  FISCAL_YEAR,
  checkYearNumber,
  getFiscalYearOf,
  validateFiscalYearOptions,
} from '../../_internal/_fiscal';
import type { DayBoundaryOptions, FiscalYearOptions } from '../../types';
import type { FiscalYear } from '../types';

/**
 * 今年度
 * `timeZone` を省くと、実行している環境のローカルの今日で数える。
 * `dayStartHour` を指定すると、区切りより前の時刻は前の日として扱う
 * @param options 年度の定義と、場所と1日の区切りのオプション
 * @returns 今年度
 */
export default function now(
  options: FiscalYearOptions & DayBoundaryOptions = {},
): FiscalYear {
  const definition = validateFiscalYearOptions(options);
  return checkYearNumber(
    getFiscalYearOf(getTodayParts(options, FISCAL_YEAR), definition),
    FISCAL_YEAR,
  );
}
