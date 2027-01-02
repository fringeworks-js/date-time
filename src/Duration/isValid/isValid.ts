import type { Duration } from '../types';

/**
 * 値が時間の長さ（安全な整数。負の数も可）かどうか
 * @param value 判定する値
 * @returns 時間の長さなら `true`
 */
export default function isValid(value: unknown): value is Duration {
  return typeof value === 'number' && Number.isSafeInteger(value);
}
