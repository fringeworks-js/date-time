import { toParts } from '../../_internal/_calendarDate';
import { createLocalDate } from '../../_internal/_date';
import { getDateOfWeek, toWeekParts } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 週の月曜の0時を表す、ローカルの `Date` に変換する
 * @param week 週
 * @returns 月曜のローカルの0時の `Date`
 * @throws {RangeError} 月曜が 0001〜9999 年に収まらない場合
 */
export default function toDate(week: Week): Date {
  return createLocalDate(toParts(getDateOfWeek(toWeekParts(week), 1)));
}
