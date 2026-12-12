import type { Duration } from '../types';

/**
 * 値が長さ（安全な整数。負の数も可）か
 * @param value 確かめる値
 * @returns 長さなら `true`
 */
export default function isValid(value: unknown): value is Duration {
  return typeof value === 'number' && Number.isSafeInteger(value);
}
