import { isYearNumber } from '../../_internal/_fiscal';
import type { Year } from '../types';

/**
 * 値が年（1〜9999 の整数）か
 * @param value 確かめる値
 * @returns 年なら `true`
 */
export default function isValid(value: unknown): value is Year {
  return isYearNumber(value);
}
