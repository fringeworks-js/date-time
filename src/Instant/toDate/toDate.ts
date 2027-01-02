import type { Instant } from '../types';

/**
 * タイムスタンプを `Date` に変換する
 * @param instant タイムスタンプ
 * @returns `Date`
 */
export default function toDate(instant: Instant): Date {
  return new Date(instant);
}
