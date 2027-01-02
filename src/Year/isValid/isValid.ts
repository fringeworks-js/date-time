import { isYearNumber } from '../../_internal/_fiscal';
import type { Year } from '../types';

/**
 * 値が年（1〜9999 の整数）かどうか
 * @param value 判定する値
 * @returns 年なら `true`
 */
export default function isValid(value: unknown): value is Year {
  return isYearNumber(value);
}
