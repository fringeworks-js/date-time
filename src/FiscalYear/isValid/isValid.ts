import { isYearNumber } from '../../_internal/_fiscal';
import type { FiscalYear } from '../types';

/**
 * 値が年度（1〜9999 の整数）か
 * @param value 確かめる値
 * @returns 年度なら `true`
 */
export default function isValid(value: unknown): value is FiscalYear {
  return isYearNumber(value);
}
