import { toDayNumberOf } from '../../_internal/_calendarDate';
import { nextDateOf } from '../../_internal/_rangeDate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Bounded, DateRange } from '../types';

/**
 * 範囲の終了日の翌日（終了日を含まない条件で比較するときに使う）
 *
 * データベースの日時の列を絞り込むときは、`created_at < getExclusiveEnd(r)` と書くと、終了日の終わりまで含めることができる。
 * @param range 日付の範囲
 * @returns 終了日の翌日。終了のない範囲では `null`
 * @throws {RangeError} 終了日が 9999-12-31 の場合
 */
function getExclusiveEnd(range: Bounded): CalendarDate;
function getExclusiveEnd(range: DateRange): CalendarDate | null;
function getExclusiveEnd(range: DateRange): CalendarDate | null {
  return range.end === null
    ? null
    : nextDateOf(toDayNumberOf(range.end), 'DateRange');
}

export default getExclusiveEnd;
