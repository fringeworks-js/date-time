import { toWallClock } from '../../_internal/_dateTime';
import { toInstant } from '../../_internal/_wallClock';
import type { DateTime } from '../types';

/**
 * 日時を、UTC の日時として `Date` に変換する
 * @param dateTime 日時
 * @returns `Date`
 */
export default function toUtcDate(dateTime: DateTime): Date {
  return toInstant(toWallClock(dateTime));
}
