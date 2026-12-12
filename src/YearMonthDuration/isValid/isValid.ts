import type { YearMonthDuration } from '../types';

/**
 * 値が年月の長さ（安全な整数。負の数も可）か
 * @param value 確かめる値
 * @returns 年月の長さなら `true`
 */
export default function isValid(value: unknown): value is YearMonthDuration {
  return typeof value === 'number' && Number.isSafeInteger(value);
}
