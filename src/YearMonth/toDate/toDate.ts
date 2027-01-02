import { createLocalDate } from '../../_internal/_date';
import { toYearMonthParts } from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 年月の1日の0時を表す、ローカルの `Date` に変換する
 *
 * `Intl.DateTimeFormat` などで年月を書式化するときに使う（`{ year: 'numeric', month: 'long' }` など）。
 * @param yearMonth 年月
 * @returns 1日のローカルの0時の `Date`
 */
export default function toDate(yearMonth: YearMonth): Date {
  return createLocalDate({ ...toYearMonthParts(yearMonth), day: 1 });
}
