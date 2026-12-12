import { isMonth } from '../../_internal/_month';
import type { Month } from '../types';

/**
 * 値が月（1〜12 の整数）か
 * @param value 確かめる値
 * @returns 月なら `true`
 */
export default function isValid(value: unknown): value is Month {
  return isMonth(value);
}
