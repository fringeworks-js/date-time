import { toParts } from '../../_internal/_calendarDate';
import { createLocalDate } from '../../_internal/_date';
import type { CalendarDate } from '../types';

/**
 * 日付の0時の、ローカルの `Date` にする
 * date-fns・`Intl.DateTimeFormat`（`timeZone` を省いたとき）など、`Date` をローカルで読むライブラリに渡すときに使う。
 * 夏時間で0時が無い地域では、同じ日の1時になる
 * @param date 日付
 * @returns ローカルの0時の `Date`
 */
export default function toDate(date: CalendarDate): Date {
  return createLocalDate(toParts(date));
}
