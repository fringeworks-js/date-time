import { toDayNumberOf } from '../../_internal/_calendarDate';
import { nextDateOf } from '../../_internal/_rangeDate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { Bounded, DateRange } from '../types';

/**
 * 範囲の終わりの次の日（終わりを含まない比べ方に使う）
 * データベースの日時の列を絞り込むときは、`created_at < getExclusiveEnd(r)` のように書くと終わりの日が丸ごと入る
 * @param range 日付の範囲
 * @returns 終わりの次の日。終わりが開いていれば `null`
 * @throws {RangeError} 終わりが 9999-12-31 の場合
 */
function getExclusiveEnd(range: Bounded): CalendarDate;
function getExclusiveEnd(range: DateRange): CalendarDate | null;
function getExclusiveEnd(range: DateRange): CalendarDate | null {
  return range.end === null
    ? null
    : nextDateOf(toDayNumberOf(range.end), 'DateRange');
}

export default getExclusiveEnd;
