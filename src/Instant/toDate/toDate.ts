import type { Instant } from '../types';

/**
 * 瞬間を `Date` にする
 * @param instant 瞬間
 * @returns `Date`
 */
export default function toDate(instant: Instant): Date {
  return new Date(instant);
}
