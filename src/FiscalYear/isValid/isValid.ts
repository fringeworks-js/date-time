import { isYearNumber } from '../../_internal/_fiscal';
import type { FiscalYear } from '../types';

/**
 * 値が年度（1〜9999 の整数）かどうか
 * @param value 判定する値
 * @returns 年度なら `true`
 */
export default function isValid(value: unknown): value is FiscalYear {
  return isYearNumber(value);
}
