import { toParts } from '../../_internal/_calendarDate';
import { createLocalDate } from '../../_internal/_date';
import type { CalendarDate } from '../types';

/**
 * 日付の0時を表す、ローカルの `Date` に変換する
 *
 * date-fns や `Intl.DateTimeFormat`（`timeZone` を省略した場合）など、`Date` をローカルで扱うライブラリに渡すときに使う。
 * 夏時間で0時が存在しない地域では、その日の1時になる。
 * @param date 日付
 * @returns ローカルの0時の `Date`
 */
export default function toDate(date: CalendarDate): Date {
  return createLocalDate(toParts(date));
}
