import { toParts } from '../../_internal/_calendarDate';
import { createUtcDate } from '../../_internal/_date';
import { getDateOfWeek, toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 週の月曜の0時を表す、UTC の `Date` に変換する
 * @param week 週
 * @returns 月曜の UTC の0時の `Date`
 * @throws {RangeError} 月曜が 0001〜9999 年に収まらない場合
 */
export default function toUtcDate(week: Week): Date {
  return createUtcDate(toParts(getDateOfWeek(toWeekParts(week), 1)));
}
