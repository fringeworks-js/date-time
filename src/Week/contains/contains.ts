import { toDayNumber } from '../../_internal/_civil';
import { getWeekOf, toWeekParts } from '../../_internal/_week';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { Week } from '../types';

/**
 * 日付・日時が週に含まれるかどうか
 *
 * 日時は日付の部分で判定する。
 * @param week 週
 * @param value 日付・日時
 * @returns 含まれていれば `true`
 */
export default function contains(
  week: Week,
  value: CalendarDate | DateTime,
): boolean {
  const target = toWeekParts(week);
  const parts = getWeekOf(
    toDayNumber(
      Number(value.slice(0, 4)),
      Number(value.slice(5, 7)),
      Number(value.slice(8, 10)),
    ),
  );
  return parts.weekYear === target.weekYear && parts.week === target.week;
}
