import { isMonth } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * 値が月（1〜12 の整数）かどうか
 * @param value 判定する値
 * @returns 月なら `true`
 */
export default function isValid(value: unknown): value is Month {
  return isMonth(value);
}
