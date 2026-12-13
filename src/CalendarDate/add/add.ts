import {
  CALENDAR_DATE,
  fromDayNumberChecked,
  fromParts,
  toParts,
} from '../../_internal/_calendarDate';
import { getDaysInMonth, toDayNumber } from '../../_internal/_civil';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import {
  fromMonthNumberChecked,
  toMonthNumber,
} from '../../_internal/_yearMonth';
import type { CalendarDate } from '../types';
import type { DurationLike } from './types';

/**
 * 日付に年・月・週・日を足す（負の数で引く）
 * 年と月を先に足し、足した先の月に同じ日が無ければ末日にしてから、週と日を足す（Temporal の `add` と同じ）。
 * 1月31日に1か月足すと2月28日（うるう年は29日）になる
 * @param date 日付
 * @param duration 足す長さ（`{ days: 1 }` など）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した日付
 * @throws {RangeError} 整数でない長さを渡した場合や、0001〜9999 年を外れる場合
 */
export default function add<D extends DurationLike>(
  date: CalendarDate,
  duration: NoExtraKeys<D, DurationLike>,
): CalendarDate {
  const months =
    toInteger(duration.years, 'years') * 12 +
    toInteger(duration.months, 'months');
  const days =
    toInteger(duration.weeks, 'weeks') * 7 + toInteger(duration.days, 'days');
  let parts = toParts(date);
  if (months !== 0) {
    const { year, month } = fromMonthNumberChecked(
      toMonthNumber(parts) + months,
      CALENDAR_DATE,
    );
    parts = {
      year,
      month,
      day: Math.min(parts.day, getDaysInMonth(year, month)),
    };
  }
  if (days === 0) {
    return fromParts(parts);
  }
  return fromDayNumberChecked(
    toDayNumber(parts.year, parts.month, parts.day) + days,
  );
}
