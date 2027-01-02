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
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの今日を基準にする。
 * `dayStartHour` を指定すると、その時刻より前は前日として扱う。
 * @param options 年度の定義・タイムゾーン・日付が変わる時刻のオプション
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
